const { MongoClient, ObjectId } = require('mongodb');

// MongoDB connection string
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;
const collectionName = 'cars';

exports.handler = async (event) => {
    console.log('Event received:', JSON.stringify(event));
    
    // Extract carId from path parameters with fallback options
    let carId;
    
    // Check different possible locations of the carId
    if (event.pathParameters && event.pathParameters.carId) {
        carId = event.pathParameters.carId;
    } else if (event.queryStringParameters && event.queryStringParameters.carId) {
        carId = event.queryStringParameters.carId;
    } else if (event.carId) {
        carId = event.carId;
    } else if (typeof event === 'string') {
        try {
            // Try parsing event as JSON string
            const parsedEvent = JSON.parse(event);
            carId = parsedEvent.carId || parsedEvent.id;
        } catch (e) {
            // If not JSON, use event as carId
            carId = event;
        }
    } else if (event.body) {
        try {
            const body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
            carId = body.carId || body.id;
        } catch (e) {
            // Ignore parsing errors
        }
    }
    
    // If no carId found, return error
    if (!carId) {
        console.log('No carId provided in the event:', event);
        return {
            statusCode: 400,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({ 
                message: 'Missing carId parameter',
                eventReceived: event 
            })
        };
    }
    
    console.log(`Looking for car with ID: ${carId}`);
    
    let client;
    try {
        // Connect to MongoDB
        client = new MongoClient(uri);
        await client.connect();
        
        // Query for the car using ObjectId
        const database = client.db(dbName);
        const collection = database.collection(collectionName);
        
        // Convert string ID to ObjectId
        let car;
        try {
            // Try to find by ObjectId
            car = await collection.findOne({ _id: new ObjectId(carId) });
        } catch (err) {
            console.log('ObjectId conversion failed, trying as string:', err.message);
            // If ObjectId conversion fails, try as string (fallback)
            car = await collection.findOne({ _id: carId });
        }
        
        if (!car) {
            console.log(`Car not found with ID: ${carId}`);
            return {
                statusCode: 404,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({ message: 'Car not found' })
            };
        }
        
        console.log('Car found:', JSON.stringify(car));
        
        // Return successful response
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify(car)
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