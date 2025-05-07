const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema({
    locationImageUrl: {
        type: String,
        required: true,
    },
    locationName: {
        type: String,
        required: true,
    },
    locationAddress: {
        type: String,
        required: true,
    },
}, {
    timestamps: true
});

const Location = mongoose.models.Location || mongoose.model("Location", locationSchema);

module.exports = {
    Location
}