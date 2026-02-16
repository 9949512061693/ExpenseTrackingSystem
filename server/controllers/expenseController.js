const Expense = require('../models/expenseModel');


exports.getAllExpenses = async (req, res) => {
    try {
        // Filter expenses by logged-in user
        const expenses = await Expense.find({ user: req.user._id })
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: expenses.length,
            data: expenses
        });

    } catch (error) {
        console.error('Get All Expenses Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch expenses'
        });
    }
};


exports.createExpense = async (req, res) => {
    try {
        const { description, amount, category, date, notes } = req.body;

        // Validation
        if (!description || !amount || !category) {
            return res.status(400).json({
                success: false,
                message: 'Please provide description, amount, and category'
            });
        }

        // Create expense with logged-in user
        const newExpense = await Expense.create({
            user: req.user._id,
            description,
            amount,
            category,
            date: date || Date.now(),
            notes
        });

        res.status(201).json({
            success: true,
            message: 'Expense created successfully',
            data: newExpense
        });

    } catch (error) {
        console.error('Create Expense Error:', error);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation Error',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to create expense'
        });
    }
};


exports.updateExpense = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if ID is valid
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid expense ID'
            });
        }

        // Find expense
        let expense = await Expense.findById(id);

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: 'Expense not found'
            });
        }

        // Check if user owns this expense
        if (expense.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this expense'
            });
        }

        // Update expense
        expense = await Expense.findByIdAndUpdate(
            id,
            req.body,
            { 
                new: true, 
                runValidators: true 
            }
        );

        res.status(200).json({
            success: true,
            message: 'Expense updated successfully',
            data: expense
        });

    } catch (error) {
        console.error('Update Expense Error:', error);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation Error',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to update expense'
        });
    }
};


exports.deleteExpenses = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if ID is valid
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid expense ID'
            });
        }

        // Find expense
        const expense = await Expense.findById(id);

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: 'Expense not found'
            });
        }

        // Check if user owns this expense
        if (expense.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this expense'
            });
        }

        // Delete expense
        await expense.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Expense deleted successfully'
        });

    } catch (error) {
        console.error('Delete Expense Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete expense'
        });
    }
};

exports.getExpenseStats = async (req, res) => {
    try {
        const stats = await Expense.aggregate([
            // Filter by user
            { $match: { user: req.user._id } },
            
            // Group by category
            {
                $group: {
                    _id: '$category',
                    totalAmount: { $sum: '$amount' },
                    count: { $sum: 1 },
                    avgAmount: { $avg: '$amount' }
                }
            },
            
            // Sort by total amount descending
            { $sort: { totalAmount: -1 } }
        ]);

        // Calculate total expenses
        const totalExpenses = await Expense.aggregate([
            { $match: { user: req.user._id } },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$amount' },
                    count: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: {
                categoryStats: stats,
                overall: totalExpenses[0] || { total: 0, count: 0 }
            }
        });

    } catch (error) {
        console.error('Get Stats Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch statistics'
        });
    }
};