const express = require('express');
const router = express.Router();
const { getExpenses, createExpense, deleteExpense, getMonthlySummary } = require('../controllers/expenseController');

router.route('/').get(getExpenses).post(createExpense);
router.route('/summary/:month/:year').get(getMonthlySummary);
router.route('/:id').delete(deleteExpense);

module.exports = router;