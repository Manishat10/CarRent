const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://t5-db:J7RcZS5OJXcbffXA@cluster0.zrvxcph.mongodb.net/";
let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
    if (cachedDb) {
        return { client: cachedClient, db: cachedDb };
    }

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db("userDB"); // Use your actual database name

    cachedClient = client;
    cachedDb = db;
    return { client, db };
}

exports.handler = async (event) => {
    const headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "OPTIONS,POST",
    };

    if (event.httpMethod === "OPTIONS") {
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ message: "CORS preflight successful" }),
        };
    }

    if (event.httpMethod === "POST") {
        try {
            const { db } = await connectToDatabase();
            const bookingsCollection = db.collection("feedbacks");

            const feedbackData = JSON.parse(event.body || "{}");
            const { bookingId, feedback } = feedbackData;

            // Validate inputs
            if (!bookingId || !feedback || typeof feedback.rating !== "number" || typeof feedback.comment !== "string") {
                return {
                    statusCode: 400,
                    headers,
                    body: JSON.stringify({ message: "Invalid bookingId or feedback data" }),
                };
            }

            // Insert new feedback document
            await bookingsCollection.insertOne({
                orderId: bookingId,
                feedback,
                createdAt: new Date()
            });

            return {
                statusCode: 201,
                headers,
                body: JSON.stringify({ message: "Feedback created successfully!" }),
            };
        } catch (error) {
            console.error("Error while creating feedback:", error);
            return {
                statusCode: 500,
                headers,
                body: JSON.stringify({ message: "Internal Server Error", error: error.message }),
            };
        }
    }

    return {
        statusCode: 405,
        headers,
        body: JSON.stringify({ message: "Method Not Allowed" }),
    };
};
