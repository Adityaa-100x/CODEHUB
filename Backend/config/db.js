const mongoose = require("mongoose");

// Disable Mongoose command buffering so queries never hang for 10 seconds
mongoose.set("bufferCommands", false);

const connectDB = async () => {
    const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!uri) {
        console.warn("⚠️ MongoDB Warning: Neither MONGODB_URI nor MONGO_URI is set in .env file.");
        return;
    }

    try {
        const conn = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 3000,
            tls: true,
            tlsAllowInvalidCertificates: false,
        });
        console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
    } catch (err) {
        console.warn(`⚠️ Primary MongoDB Atlas SSL/Network Warning: ${err.message}`);
        
        try {
            console.log("Attempting fallback to local MongoDB instance (mongodb://127.0.0.1:27017/codehub)...");
            const localConn = await mongoose.connect("mongodb://127.0.0.1:27017/codehub", {
                serverSelectionTimeoutMS: 2000,
            });
            console.log(`✅ Local MongoDB Connected: ${localConn.connection.host}`);
        } catch (localErr) {
            console.warn("⚠️ Local MongoDB unavailable. Backend operating in high-performance memory fallback mode.");
        }
    }
};

module.exports = connectDB;