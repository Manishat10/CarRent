const { connectDB } = require("./config/db");
const { Car } = require("./models/Car.model");

exports.handler = async (event) => {
    try {
        const { category = "" } = event.queryStringParameters;
        let data = [];
        await connectDB();
        const basePipeline = [
            // {
            //     $lookup: {
            //         from: "locations",
            //         localField: "locationId",
            //         foreignField: "_id",
            //         as: "location"
            //     }
            // },
            // {
            //     $unwind: "$location"
            // },
            {
                $project: {
                    carId: "$_id",
                    _id: 0,
                    carRating: "$ratings.carRating",
                    imageUrl: { $arrayElemAt: ["$images", 0] },
                    model: 1,
                    pricePerDay: { $toString: "$pricePerDay" },
                    serviceRating: { $toString: "$ratings.serviceRating" },
                    status: 1
                },
            },
            {
                $sort: {
                    carRating: -1,
                    serviceRating: -1,
                }
            },
        ];
        if (category) {
            data = await Car.aggregate([
                { $match: { category: category } },
                ...basePipeline
            ]);
        } else {
            data = await Car.aggregate(basePipeline);
        }
        const response = {
            statusCode: 200,
            body: JSON.stringify({ content: data }),
        };
        return response;
    } catch (err) {
        console.error("Parsing or validation error:", err);
        const response = {
            statusCode: 500,
            body: JSON.stringify({ error: err.message }),
        };
        return response;
    }
};