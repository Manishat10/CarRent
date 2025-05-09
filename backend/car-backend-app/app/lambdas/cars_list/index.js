const { MongoClient, ObjectId } = require('mongodb');

// MongoDB connection string
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;
const carsCollection = 'cars';
const locationsCollection = 'locations';
const bookingsCollection = 'bookings'; // Assuming you have this collection

exports.handler = async (event) => {
    console.log('Event received:', JSON.stringify(event));
    
    // Extract query parameters
    const queryParams = event.queryStringParameters || {};
    
    // Pagination parameters
    const page = parseInt(queryParams.page) || 1;
    const size = parseInt(queryParams.size) || 8;
    const skip = (page - 1) * size;
    
    // Build filter object based on query parameters
    const filter = {};
    
    // Location filter - consider both pickup and drop-off locations
    // Since they are the same in your system, we'll use either one if provided
    if (queryParams.pickupLocationId || queryParams.dropOffLocationId) {
        const locationId = queryParams.pickupLocationId || queryParams.dropOffLocationId;
        filter['location'] = new ObjectId(locationId);
    }
    
    // Car category filter
    if (queryParams.category) {
        filter.category = queryParams.category;
    }
    
    // Gearbox type filter
    if (queryParams.gearBoxType) {
        filter.gearBoxType = queryParams.gearBoxType;
    }
    
    // Fuel type filter
    if (queryParams.fuelType) {
        filter.fuelType = queryParams.fuelType;
    }
    
    // Price range filter
    if (queryParams.minPrice || queryParams.maxPrice) {
        filter.pricePerDay = {};
        
        if (queryParams.minPrice) {
            filter.pricePerDay.$gte = parseInt(queryParams.minPrice);
        }
        
        if (queryParams.maxPrice) {
            filter.pricePerDay.$lte = parseInt(queryParams.maxPrice);
        }
    }
    
    // Always filter for available cars
    filter.status = 'AVAILABLE';
    
    console.log('Filter criteria:', JSON.stringify(filter));
    
    let client;
    try {
        // Connect to MongoDB
        client = new MongoClient(uri);
        await client.connect();
        
        const database = client.db(dbName);
        const carsCol = database.collection(carsCollection);
        const locationsCol = database.collection(locationsCollection);
        
        // Handle date filtering if pickup and drop-off dates are provided
        if (queryParams.pickupDateTime && queryParams.dropOffDateTime) {
            const pickupDate = new Date(queryParams.pickupDateTime);
            const dropOffDate = new Date(queryParams.dropOffDateTime);
            
            // First, get all cars that match our basic filters
            const eligibleCars = await carsCol.find(filter).toArray();
            const eligibleCarIds = eligibleCars.map(car => car._id);
            
            // Find bookings that overlap with the requested period
            const bookingsCol = database.collection(bookingsCollection);
            const overlappingBookings = await bookingsCol.find({
                carId: { $in: eligibleCarIds },
                $or: [
                    // Booking starts during requested period
                    {
                        startDate: { $lte: dropOffDate },
                        endDate: { $gte: pickupDate }
                    },
                    // Booking ends during requested period
                    {
                        startDate: { $lte: dropOffDate },
                        endDate: { $gte: pickupDate }
                    },
                    // Booking encompasses requested period
                    {
                        startDate: { $lte: pickupDate },
                        endDate: { $gte: dropOffDate }
                    }
                ]
            }).toArray();
            
            // Get IDs of booked cars
            const bookedCarIds = overlappingBookings.map(booking => booking.carId.toString());
            
            // Filter out booked cars
            const availableCarIds = eligibleCarIds
                .map(id => id.toString())
                .filter(id => !bookedCarIds.includes(id))
                .map(id => new ObjectId(id));
            
            // If no cars are available for the date range, return empty result
            if (availableCarIds.length === 0) {
                return {
                    statusCode: 200,
                    headers: {
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    },
                    body: JSON.stringify({
                        content: [],
                        currentPage: page,
                        totalElements: 0,
                        totalPages: 0
                    })
                };
            }
            
            // Update our filter to only include available cars
            filter._id = { $in: availableCarIds };
        }
        
        // Get total count for pagination
        const totalElements = await carsCol.countDocuments(filter);
        const totalPages = Math.ceil(totalElements / size);
        
        // Get cars with pagination
        const cars = await carsCol.find(filter)
            .skip(skip)
            .limit(size)
            .toArray();
        
        // Get location details for all cars
        const locationIds = cars
            .map(car => car.location)
            .filter(id => id) // Filter out undefined/null
            .map(id => new ObjectId(id));
        
        let locations = {};
        if (locationIds.length > 0) {
            const locationDocs = await locationsCol.find({ _id: { $in: locationIds } }).toArray();
            locations = locationDocs.reduce((acc, loc) => {
                acc[loc._id.toString()] = `${loc.country || ''}, ${loc.city || ''}`.trim();
                return acc;
            }, {});
        }
        
        // Transform data to match expected response format
        const content = cars.map(car => {
            const locationId = car.location ? car.location.toString() : null;
            return {
                carId: car._id.toString(),
                model: car.model,
                pricePerDay: car.pricePerDay.toString(),
                status: car.status,
                imageUrl: car.images && car.images.length > 0 ? car.images[0] : null,
                carRating: car.carRating ? car.carRating.toString() : "0",
                serviceRating: car.serviceRating ? car.serviceRating.toString() : "0",
                location: locationId && locations[locationId] ? locations[locationId] : "Unknown"
            };
        });
        // Create response object
        const response = {
            content,
            currentPage: page,
            totalElements,
            totalPages
        };
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify(response)
        };
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            
            body: JSON.stringify({ 
                message: 'Internal server error',
                error: error.message 
            })
        };
    } finally {
        // Close the connection
        if (client) await client.close();
    }
};