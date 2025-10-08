const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb+srv://t5-db:J7RcZS5OJXcbffXA@cluster0.zrvxcph.mongodb.net/";
let cachedClient = null;
let cachedDb = null;

async function connectToDatabase() {
    if (cachedDb) return { client: cachedClient, db: cachedDb };

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db("userDB");
    cachedClient = client;
    cachedDb = db;
    return { client, db };
}

exports.handler = async (event) => {
    console.log("Received event:", event);

    const headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "OPTIONS,POST,GET",
    };

    try {
        const { httpMethod, queryStringParameters, body } = event;
        const { db } = await connectToDatabase();
        const bookingsCollection = db.collection("bookings");

        if (httpMethod === "OPTIONS") {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({ message: "CORS preflight success" }),
            };
        }

        if (httpMethod === "GET") {
            const status = queryStringParameters?.status || "all";
            const query = status === "all" ? {} : { status };

            const bookings = await bookingsCollection.aggregate([
                { $match: query },
                {
                    $lookup: {
                        from: "cars",
                        localField: "car",
                        foreignField: "_id",
                        as: "carDetails",
                    },
                },
                {
                    $lookup: {
                        from: "locations",
                        localField: "pickUpLocation",
                        foreignField: "_id",
                        as: "pickUpLocationDetails",
                    },
                },
                {
                    $lookup: {
                        from: "locations",
                        localField: "dropOffLocation",
                        foreignField: "_id",
                        as: "dropOffLocationDetails",
                    },
                },
                {
                    $project: {
                        _id: 1,
                        car: { $arrayElemAt: ["$carDetails", 0] },
                        user: 1,
                        status: 1,
                        pickUpDate: 1,
                        dropOffDate: 1,
                        pickUpLocation: { $arrayElemAt: ["$pickUpLocationDetails", 0] },
                        dropOffLocation: { $arrayElemAt: ["$dropOffLocationDetails", 0] },
                        madeBy: 1,
                        createdAt: 1,
                        updatedAt: 1,
                    },
                },
            ]).toArray();

            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(bookings),
            };
        }

        if (httpMethod === "POST") {
            const { bookingId, status } = JSON.parse(body || "{}");

            if (!bookingId || !status) {
                return {
                    statusCode: 400,
                    headers,
                    body: JSON.stringify({ error: "Missing booking ID or status" }),
                };
            }

            if (!ObjectId.isValid(bookingId)) {
                return {
                    statusCode: 400,
                    headers,
                    body: JSON.stringify({ error: "Invalid booking ID format" }),
                };
            }

            const result = await bookingsCollection.updateOne(
                { _id: new ObjectId(bookingId) },
                { $set: { status, updatedAt: new Date() } }
            );

            if (result.modifiedCount === 1) {
                return {
                    statusCode: 200,
                    headers,
                    body: JSON.stringify({ message: `Booking status updated to ${status}` }),
                };
            } else {
                return {
                    statusCode: 404,
                    headers,
                    body: JSON.stringify({ error: "Booking not found" }),
                };
            }
        }

        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: "Method Not Allowed" }),
        };
    } catch (error) {
        console.error("Error:", error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ message: "Internal Server Error", error: error.message }),
        };
    }
};
