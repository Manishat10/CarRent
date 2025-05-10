const { connectDB } = require("./config/db");
const { Car } = require("./models/Car.model");
const { categorySchema } = require("./schemas/query");
const { formatResponse } = require("./config/response");

exports.handler = async (event) => {
    try {
        const queryParams = event.queryStringParameters || {};
        const { category = "", size = 4 } = queryParams;
        const parsedCategory = categorySchema.parse(category);
        let data = [];
        await connectDB();
        const basePipeline = [
            {
                $match: {
                    status: "AVAILABLE",
                }
            },
            {
                $lookup: {
                    from: "location",
                    localField: "location",
                    foreignField: "_id",
                    as: "locationDetails",
                }
            },
            {
                $project: {
                    carId: "$_id",
                    _id: 0,
                    carRating: 1,
                    imageUrl: { $arrayElemAt: ["$images", 0] },
                    model: 1,
                    pricePerDay: 1,
                    serviceRating: 1,
                    status: 1,
                    locationDetails: {
                        $arrayElemAt: ["$locationDetails", 0]
                    },
                },
            },
            {
                $sort: {
                    carRating: -1,
                    serviceRating: -1,
                }
            },
            {
                $limit: parseInt(size)
            },
        ];

        if (parsedCategory) {
            data = await Car.aggregate([
                { $match: { category: parsedCategory } },
                ...basePipeline
            ]);
        } else {
            data = await Car.aggregate(basePipeline);
        }
        console.log("Data fetched successfully:", data);
        return formatResponse(200, { content: data });
    } catch (err) {
        console.error("Parsing or validation error:", err);
        return formatResponse(500, { error: err.message })
    }
};