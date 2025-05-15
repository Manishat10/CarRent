const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://t5-db:J7RcZS5OJXcbffXA@cluster0.zrvxcph.mongodb.net/";
let cachedClient = null;
let cachedDb = null;

// corrected code
async function connectToDatabase() {
    if (cachedDb) {
        return { client: cachedClient, db: cachedDb };
    }

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db("booking"); // Replace with your database name if needed

    cachedClient = client;
    cachedDb = db;
    return { client, db };
}

exports.handler = async (event) => {
    try {
        const requestBody = JSON.parse(event.body || "{}");
        const status = requestBody.status || "all";

        // Use the caching connection logic to get the database instance
        const { db } = await connectToDatabase();
        const bookingsCollection = db.collection("my_booking"); // Replace with your collection name

        // Construct the query based on the requested status
        const query = status === "all" ? {} : { status };
        const bookings = await bookingsCollection.find(query).toArray();

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify(bookings)
        };
    } catch (error) {
        console.error("Error:", error);
        return {
            statusCode: 500,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
            },
            body: JSON.stringify({ message: "Internal Server Error" })
        };
    }
};