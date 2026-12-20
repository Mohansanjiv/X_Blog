
const mongoose = require("mongoose");
const dns = require("node:dns");

const connectDB = async () => {
    try {
        // Use Google DNS for MongoDB Atlas SRV resolution
        dns.setServers(["8.8.8.8", "8.8.4.4"]);

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000,
        });

        console.log("MongoDB connected successfully");
        console.log("Database:", mongoose.connection.name);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
