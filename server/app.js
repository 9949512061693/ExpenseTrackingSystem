const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const expenseRouter = require('./routes/expenseRoutes');
const authRouter = require('./routes/authRoutes');

const app = express();

// MIDDLEWARES 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Logging in development
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// API ROUTES
app.use('/api/v2/auth', authRouter);
app.use('/api/v2/expense', expenseRouter);

// Replace the wildcard route with a standard 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

// Health Check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Expense Tracker API is running",
        version: "2.0",
        endpoints: {
            auth: "/api/v2/auth",
            expenses: "/api/v2/expense"
        }
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

module.exports = app;