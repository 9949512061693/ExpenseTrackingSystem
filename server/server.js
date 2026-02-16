require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const connectDB = require('./config/db');

// DATABASE CONNECTION
console.log('DATABASE_URI:', process.env.DATABASE_URI);
connectDB();

const port = process.env.PORT || 8001;

const server = app.listen(port, () => {
    console.log("Server is running on port", port);
});

// Graceful shutdown
process.on("SIGINT", async () => {
    await mongoose.connection.close();
    server.close(() => {
        console.log("Server closed. MongoDB disconnected.");
        process.exit(1);
    });
});
