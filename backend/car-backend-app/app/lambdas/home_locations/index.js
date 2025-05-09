// Lambda function to get the home about us data from MongoDB
const { MongoClient } = require('mongodb');

// Constants
const DB_NAME = "userDB";
const LOCATION_COLLECTION = "locations";

//Headers for response 
function corsHeaders() {
    return {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
        "Access-Control-Allow-Methods": "OPTIONS, GET",
        "Content-Type": "application/json",
    };
}

//Helper function to get locations data
const getLocationsData = async(db) => {
    try {
        const data = await db.collection(LOCATION_COLLECTION).find({}).toArray();
        const content = data.map(item => ({
            locationAddress: item.locationAddress,
            locationId: item._id.toString(),
            locationMap: item.locationMapQuery,
            locationName: item.locationName
        }));
        return content;
    } catch (error) {
        console.error('Error getting locations data:', error);
        throw error;
    }
};

// Main handler function
exports.handler = async (event) => {
    console.log('Lambda function started');
    let client;

    try {
        // Connect to MongoDB
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error('MONGO_URI environment variable is not set');
        }

        client = new MongoClient(uri);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(DB_NAME);

        // Get locations data
        const content = await getLocationsData(db);
        console.log('Retrieved locations:', content);

        // Return success response with the content
        return {
            statusCode: 200,
            headers: corsHeaders(),
            body: JSON.stringify({
                success: true,
                data: {
                    content
                }
            })
        };

    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: corsHeaders(),
            body: JSON.stringify({
                success: false,
                error: 'Internal Server Error',
                message: error.message
            })
        };
    } finally {
        // Close the connection
        if (client) {
            try {
                await client.close();
                console.log('MongoDB connection closed');
            } catch (error) {
                console.error('Error closing MongoDB connection:', error);
            }
        }
    }
};



