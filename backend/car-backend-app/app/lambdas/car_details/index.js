const { MongoClient } = require('mongodb');

// MongoDB connection string
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;
const collectionName = 'cars';

exports.handler = async (event) => {
    // Extract carId from path parameters
    const carId = event.pathParameters.carId;
    
    let client;
    try {
        // Connect to MongoDB
        client = new MongoClient(uri);
        await client.connect();
        
        // Query for the car
        const database = client.db(dbName);
        const collection = database.collection(collectionName);
        const car = await collection.findOne({ _id: carId });
        
        if (!car) {
            return {
                statusCode: 404,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*' // For CORS
                },
                body: JSON.stringify({ message: 'Car not found' })
            };
        }
        
        // Return successful response
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*' // For CORS
            },
            body: JSON.stringify(car)
        };
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*' // For CORS
            },
            body: JSON.stringify({ message: 'Internal server error' })
        };
    } finally {
        // Close the connection
        if (client) await client.close();
    }
};