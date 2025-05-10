const { formatResponse } = require("./config/response");
const { connectDB } = require("./config/db");
const { Booking } = require("./models/Booking.model");

exports.handler = async (event) => {
    try {
        const body = JSON.parse(event.body);
        const requiredFields = ["carId", "clientId", "pickUpLocationId", "dropOffLocationId", "pickUpDate", "dropOffDate"];
        for (const field of requiredFields) {
            if (!body[field]) {
                return formatResponse(400, { error: `${field} is required` });
            }
        }

        const pickUpDate = new Date(body.pickUpDate);
        const dropOffDate = new Date(body.dropOffDate);

        if (pickUpDate >= dropOffDate) {
            return formatResponse(400, { error: "Pickup date must be before dropoff date" });
        }

        await connectDB();

        const conflictingBooking = await Booking.findOne({
            car: body.carId,
            $or: [
                {
                    pickUpDate: { $lt: dropOffDate },
                    dropOffDate: { $gt: pickUpDate },
                },
            ],
        });

        if (conflictingBooking) {
            return formatResponse(409, { error: "Car is already booked for this time frame" });
        }

        const booking = await Booking.create({
            car: body.carId,
            user: body.clientId,
            pickUpLocation: body.pickUpLocationId,
            dropOffLocation: body.dropOffLocationId,
            pickUpDate,
            dropOffDate,
            madeBy: "client",
            status: "reserved"
        });
        return formatResponse(200, { message: "Booking created successfully", booking });
    } catch (err) {
        console.error("Booking error:", err);
        return formatResponse(500, { error: err.message });
    }
};