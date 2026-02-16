const mongoose = require('mongoose');

const connectDB = async () => {
    try {

        const DB = process.env.DATABASE_URI.replace(
            "<PASSWORD>",
            process.env.DATABASE_PASSWORD
        );

        const conn = await mongoose.connect(DB);

        console.log("MongoDB connected:", conn.connection.host);

    } catch (error) {
        console.log("MongoDB connection error:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
