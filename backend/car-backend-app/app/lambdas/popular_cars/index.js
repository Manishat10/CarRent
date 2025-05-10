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
        const matchStage = {
            $match: {
                status: "AVAILABLE",
                ...(parsedCategory ? { category: parsedCategory } : {})
            }
        };

        const finalPipeline = [
            matchStage,
            {
                $lookup: {
                    from: "locations",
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
                    location: {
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
        data = await Car.aggregate(finalPipeline);
        return formatResponse(200, { content: data });
    } catch (err) {
        console.error("Parsing or validation error:", err);
        return formatResponse(500, { error: err.message })
    }
};