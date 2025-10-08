const { formatResponse } = require("./config/response");
const { connectDB } = require("./config/db");
const { Booking } = require("./models/Booking.model");

exports.handler = async (event) => {
    try {
        const body = JSON.parse(event.body);
        const requiredFields = ["userId"];
        for (const field of requiredFields) {
            if (!body[field]) {
                return formatResponse(400, { error: `${field} is required` });
            }
        }
        await connectDB();

        const clientBookings = await Booking.aggregate([
            {
                $match: {
                    user: body.userId,
                },
            },
            {
                $lookup: {
                    "from": "cars",
                    "localField": "car",
                    "foreignField": "_id",
                    "as": "carDetails"
                }
            },
            {
                $project: {
                    bookingId: "$_id",
                    bookingStatus: "$status",
                    carImageUrl: { $arrayElemAt: ["$carDetails.images", 0] },
                    carModel: "$carDetails.model",
                    orderDetails: {
                        $concat: [
                            "#",
                            { $toString: "$_id" },
                            " (",
                            { $dateToString: { format: "%d/%m/%Y", date: "$createdAt" } },
                            ")"
                        ]
                    },
                }
            }
        ]);
        return formatResponse(200, { content: clientBookings });
    } catch (err) {
        console.error("Booking error:", err);
        return formatResponse(500, { error: err.message });
    }
};