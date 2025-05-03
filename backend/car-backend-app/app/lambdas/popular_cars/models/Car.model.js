const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
    model: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ["ECONOMY", "COMFORT", "BUSINESS", "PREMIUM", "CROSSOVER", "MINIVAN", "ELECTRIC"]
    },
    pricePerDay: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["AVAILABLE", "BOOKED", "UNAVAILABLE"],
        default: "AVAILABLE"
    },
    gearBoxType: {
        type: String,
        enum: ["MANUAL", "AUTOMATIC"]
    },
    fuelType: {
        type: String,
        enum: ["PETROL", "DIESEL", "ELECTRIC", "HYBRID"]
    },
    locationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Location"
    },
    images: [String],
    specifications: {
        engineCapacity: String,
        fuelConsumption: String,
        passengerCapacity: String,
        climateControl: {
            type: String,
            enum: ["NONE", "AIR_CONDITIONER", "CLIMATE_CONTROL", "TWO_ZONE_CLIMATE_CONTROL"]
        }
    },
    ratings: {
        carRating: Number,
        serviceRating: Number
    }
}, {
    timestamps: true
});

const Car = mongoose.models.Car || mongoose.model("Car", carSchema);

module.exports = {
    Car
}