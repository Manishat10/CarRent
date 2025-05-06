const mongoose = require("mongoose");

let cachedConnection = null;

const connectDB = async () => {
    if (cachedConnection) {
        console.log("Using cached MongoDB connection: ", cachedConnection.connection.host);
        return cachedConnection;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        cachedConnection = conn;
        console.log("MongoDB Connected: ", conn.connection.host);
        return conn;
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = { connectDB };