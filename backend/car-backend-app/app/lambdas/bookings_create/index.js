const { formatResponse } = require("./config/response");
const { connectDB } = require("./config/db");
const { Booking } = require("./models/Booking.model");
const moment = require("moment");
const { User } = require("./models/User.model");
const { jwtDecode } = require("jwt-decode");

function formatDateToMMMDD(date) {
    return moment(date).format("MMM Do");
}

function formatDateToDDMMYY(date) {
    return moment(date).format("DD.MM.YY");
}

function formatDateToHHMMDDMMM(date) {
    return moment(date).format("HH:mm A DD MMM");
}

exports.handler = async (event) => {
    try {
        const token = event.headers.Authorization;
        if (!token) {
            return formatResponse(401, { error: "Unauthorized" });
        }
        const tokenParts = token.split(" ");
        if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer") {
            return formatResponse(401, { error: "Invalid token format" });
        }
        const jwt = tokenParts[1];
        const decodedToken = jwtDecode(jwt);
        const body = JSON.parse(event.body);
        await connectDB();
        const clientId = await User.findOne({ email: decodedToken.email });
        if (!clientId) {
            return formatResponse(401, { error: "Unauthorized" });
        }
        body.clientId = clientId._id;
        const requiredFields = ["carId", "pickUpLocationId", "dropOffLocationId", "pickUpDate", "dropOffDate"];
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

        const supportAgents = await User.find({ role: "Support" });
        if (!supportAgents || supportAgents.length === 0) {
            return formatResponse(500, { error: "No support agents available" });
        }
        const randomSupportAgent = supportAgents[Math.floor(Math.random() * supportAgents.length)];
        const booking = await Booking.create({
            car: body.carId,
            user: body.clientId,
            supportAgent: randomSupportAgent._id,
            pickUpLocation: body.pickUpLocationId,
            dropOffLocation: body.dropOffLocationId,
            pickUpDate,
            dropOffDate,
            madeBy: "client",
            status: "reserved"
        });
        const car = await Booking.aggregate([
            { $match: { _id: booking._id } },
            {
                $lookup: {
                    from: "cars",
                    localField: "car",
                    foreignField: "_id",
                    as: "carDetails",
                },
            },
            {
                $project: {
                    _id: 1,
                    model: "$carDetails.model",
                },
            },
        ]);
        return formatResponse(200, { message: `New booking was successfully created. \n${car[0].model} is booked for ${formatDateToMMMDD(body.pickUpDate)} - ${formatDateToMMMDD(body.dropOffDate)} \nYou can change booking details until ${formatDateToHHMMDDMMM(body.dropOffDate)}\nYour order: #${booking._id} (${formatDateToDDMMYY(booking.createdAt)})` });
    } catch (err) {
        console.error("Booking error:", err);
        return formatResponse(500, { error: err.message });
    }
};