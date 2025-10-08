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

    // Handle CORS Preflight
    if (event.httpMethod === "OPTIONS") {
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ message: "CORS preflight successful" }),
        };
    }

    // Handle POST Request
    if (event.httpMethod === "POST") {
        try {
            const { db } = await connectToDatabase();
            const feedbacksCollection = db.collection("feedbacks");

            // Parse and validate the request body
            const requestBody = JSON.parse(event.body || "{}");
            const { content } = requestBody;

            // Ensure content array exists and contains valid feedback objects
            if (!Array.isArray(content) || content.length === 0) {
                return {
                    statusCode: 400,
                    headers,
                    body: JSON.stringify({ message: "Content array is invalid or empty" }),
                };
            }

            // Validate each feedback object
            const feedbackDocuments = content.map((feedback) => {
                const {
                    userid,
                    carImageUrl,
                    carModel,
                    date,
                    feedbackId,
                    feedbackText,
                    orderid,
                    rating,
                } = feedback;

                // Validate individual fields in the feedback object
                if (
                    !userid ||
                    !carImageUrl ||
                    !carModel ||
                    !date || // Use the date as-is without applying formatting
                    !feedbackId ||
                    !feedbackText ||
                    !orderid ||
                    typeof rating !== "string" // Ensure rating is a string as per the payload
                ) {
                    throw new Error("Invalid feedback structure for one of the items in content array");
                }

                // Construct and return a feedback document for MongoDB
                return {
                    userid,
                    carImageUrl,
                    carModel,
                    date, // Save the date as-is from the request payload
                    feedbackId,
                    feedbackText,
                    orderid,
                    rating: parseFloat(rating), // Convert rating to number for saving in MongoDB
                    createdAt: new Date(), // Timestamp for when the feedback is created
                };
            });

            // Insert all feedback documents into MongoDB
            await feedbacksCollection.insertMany(feedbackDocuments);

            // Success response
            return {
                statusCode: 201,
                headers,
                body: JSON.stringify({
                    message: "Feedback created successfully!",
                    data: feedbackDocuments,
                }),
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

    // Method not allowed
    return {
        statusCode: 405,
        headers,
        body: JSON.stringify({ message: "Method Not Allowed" }),
    };
};