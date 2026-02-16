const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Expense must belong to a user']
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            maxlength: [100, 'Description cannot exceed 100 characters'],
        },
        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min: [0.01, 'Amount must be at least 0.01'],
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: {
                values: [
                    "Food",
                    "Transportation",
                    "Electronics",
                    "Entertainment",
                    "Shopping",
                    "Bills",
                    "HealthCare",
                    "Other",
                ],
                message: '{VALUE} is not a valid category'
            }
        },
        date: {
            type: Date,
            default: Date.now
        },
        notes: {
            type: String,
            trim: true,
            maxlength: [500, 'Notes cannot exceed 500 characters'],
        },
    },
    { 
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

// Round amount before saving
expenseSchema.pre('save', function (next) {
    if (typeof this.amount === 'number') {
        this.amount = Math.round(this.amount * 100) / 100;
    }
    next();
});

// Indexes for better performance
expenseSchema.index({ user: 1, date: -1 });
expenseSchema.index({ user: 1, category: 1 });

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;