const { MongoClient, ObjectId } = require('mongodb');

// MongoDB connection details - should be in environment variables
let cachedDb = null;
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME || 'userDB';

async function connectToDatabase() {
  if (cachedDb) {
    return cachedDb;
  }
  
  const client = await MongoClient.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  
  const db = client.db(DB_NAME);
  cachedDb = db;
  return db;
}

/**
 * Lambda handler for the cars_list function
 * This handles GET requests to the /cars endpoint with filtering
 */
exports.handler = async (event, context) => {
  // Set context.callbackWaitsForEmptyEventLoop to false to reuse the MongoDB connection
  context.callbackWaitsForEmptyEventLoop = false;
  
  console.log('Received event:', JSON.stringify(event, null, 2));
  
  try {
    // Connect to MongoDB
    const db = await connectToDatabase();
    
    // Parse query parameters for filtering
    const queryParams = event.queryStringParameters || {};
    
    // Build filter object based on query parameters
    const filter = {};
    
    // Filter by model (partial match, case insensitive)
    if (queryParams.model) {
      filter.model = { $regex: queryParams.model, $options: 'i' };
    }
    
    // Filter by category
    if (queryParams.category) {
      filter.category = queryParams.category.toUpperCase();
    }
    
    // Filter by status
    if (queryParams.status) {
      filter.status = queryParams.status.toUpperCase();
    }
    
    // Filter by price range
    if (queryParams.minPrice || queryParams.maxPrice) {
      filter.pricePerDay = {};
      if (queryParams.minPrice) {
        filter.pricePerDay.$gte = parseInt(queryParams.minPrice);
      }
      if (queryParams.maxPrice) {
        filter.pricePerDay.$lte = parseInt(queryParams.maxPrice);
      }
    }
    
    // Filter by gear box type
    if (queryParams.gearBoxType) {
      filter.gearBoxType = queryParams.gearBoxType.toUpperCase();
    }
    
    // Filter by fuel type
    if (queryParams.fuelType) {
      filter.fuelType = queryParams.fuelType.toUpperCase();
    }
    
    // Filter by location - improved handling
    if (queryParams.locationId) {
      try {
        // Try to convert to ObjectId first
        filter.location = new ObjectId(queryParams.locationId);
        console.log(`Filtering by location ObjectId: ${filter.location}`);
      } catch (e) {
        // If that fails, try string comparison as fallback
        console.warn(`Could not convert locationId to ObjectId: ${queryParams.locationId}`);
        console.warn(`Falling back to string comparison`);
        filter.location = queryParams.locationId;
      }
    }
    
    // Filter by minimum rating
    if (queryParams.minRating) {
      filter.carRating = { $gte: parseFloat(queryParams.minRating) };
    }
    
    // Filter by date range (for availability)
    if (queryParams.startDate && queryParams.endDate) {
      const startDate = new Date(queryParams.startDate);
      const endDate = new Date(queryParams.endDate);
      
      if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
        // We need to find cars that are not booked during this period
        // For now, we'll just filter out cars that are already BOOKED
        if (!filter.status) {
          filter.status = "AVAILABLE";
        }
        
        console.log(`Filtering for cars available between ${startDate} and ${endDate}`);
      }
    }
    
    console.log('Applying filter:', JSON.stringify(filter, (key, value) => {
      // Handle ObjectId serialization for logging
      if (value && value.constructor && value.constructor.name === 'ObjectId') {
        return value.toString();
      }
      return value;
    }));
    
    // Use aggregation to join cars with locations
    const aggregationPipeline = [
      {
        $match: filter  // Apply filters before the lookup for better performance
      },
      {
        $lookup: {
          from: "locations",
          localField: "location",
          foreignField: "_id",
          as: "locationDetails"
        }
      },
      {
        $unwind: {
          path: "$locationDetails",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $project: {
          carId: { $toString: "$_id" },
          model: 1,
          category: 1,
          pricePerDay: { $toString: "$pricePerDay" },
          status: 1,
          gearBoxType: 1,
          fuelType: 1,
          imageUrl: { $arrayElemAt: ["$images", 0] },
          images: 1,
          engineCapacity: 1,
          fuelConsumption: 1,
          passengerCapacity: 1,
          climateControl: 1,
          carRating: { $toString: "$carRating" },
          serviceRating: { $toString: "$serviceRating" },
          locationId: { $toString: "$location" },
          location: {
            $cond: {
              if: { $ifNull: ["$locationDetails", false] },
              then: {
                id: { $toString: "$locationDetails._id" },
                name: "$locationDetails.locationName",
                address: "$locationDetails.locationAddress",
                mapQuery: "$locationDetails.locationMapQuery"
              },
              else: ","
            }
          }
        }
      }
    ];
    
    // Add sorting if requested
    if (queryParams.sortBy) {
      const sortDirection = queryParams.sortOrder === 'desc' ? -1 : 1;
      const sortField = queryParams.sortBy;
      aggregationPipeline.push({ $sort: { [sortField]: sortDirection } });
    } else {
      // Default sorting by price if no sort specified
      aggregationPipeline.push({ $sort: { pricePerDay: 1 } });
    }
    
    
    // Execute the aggregation pipeline
    const allCars = await db.collection('cars').aggregate(aggregationPipeline).toArray();
    
    console.log(`Retrieved ${allCars.length} cars with location details after filtering`);
    
    // Calculate pagination information
    const page = parseInt(queryParams.page || 1);
    const size = parseInt(queryParams.size || 10);
    const totalElements = allCars.length;
    const totalPages = Math.ceil(totalElements / size);
    

    // Apply pagination
    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const paginatedCars = allCars.slice(startIndex, endIndex);
    
    // Return successful response
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*', // Enable CORS
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        content: paginatedCars,
        currentPage: page,
        totalElements: totalElements,
        totalPages: totalPages
      })
    };
  } catch (error) {
    console.error('Error fetching cars with locations:', error);
    
    // Return error response
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        message: 'Error fetching cars with location details',
        error: error.message
      })
    };
  }
};