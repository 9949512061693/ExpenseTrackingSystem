const express = require('express');
const expenseController = require('../controllers/expenseController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Expense routes
router
    .route('/')
    .get(expenseController.getAllExpenses)
    .post(expenseController.createExpense);

router
    .route('/:id')
    .put(expenseController.updateExpense)
    .delete(expenseController.deleteExpenses);

// Statistics route
router.get('/stats/summary', expenseController.getExpenseStats);

module.exports = router;
