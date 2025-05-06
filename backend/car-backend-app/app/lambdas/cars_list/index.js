const { MongoClient } = require('mongodb');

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
 * This handles GET requests to the /cars endpoint
 */
exports.handler = async (event, context) => {
  // Set context.callbackWaitsForEmptyEventLoop to false to reuse the MongoDB connection
  context.callbackWaitsForEmptyEventLoop = false;
  
  console.log('Received event:', JSON.stringify(event, null, 2));
  
  try {
    // Connect to MongoDB
    const db = await connectToDatabase();
    
    // Query the cars collection
    const cars = await db.collection('cars').find({}).toArray();
    
    console.log(`Retrieved ${cars.length} cars from database`);
    
    // Return successful response
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*', // Enable CORS
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: true,
        cars: cars
      })
    };
  } catch (error) {
    console.error('Error fetching cars:', error);
    
    // Return error response
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        message: 'Error fetching cars',
        error: error.message
      })
    };
  }
};