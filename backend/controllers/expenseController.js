const asyncHandler = require('express-async-handler');
const Expense = require('../models/Expense');
const Category = require('../models/Category');

exports.getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find().populate('category');
  res.json({ success: true, data: expenses });
});

exports.createExpense = asyncHandler(async (req, res) => {
  if (req.body.category) {
    const category = await Category.findById(req.body.category);
    if (!category) {
      const error = new Error('Category not found');
      error.statusCode = 400;
      throw error;
    }
  }

  const expense = await Expense.create(req.body);
  const populated = await expense.populate('category');
  res.status(201).json({ success: true, data: populated });
});

exports.deleteExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) {
    const error = new Error('Expense not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, data: {} });
});

exports.getMonthlySummary = asyncHandler(async (req, res) => {
  const { month, year } = req.params;
  const monthNumber = Number(month);
  const yearNumber = Number(year);
  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12 ||
      !Number.isInteger(yearNumber) || yearNumber < 1) {
    const error = new Error('Month must be between 1 and 12 and year must be a positive integer');
    error.statusCode = 400;
    throw error;
  }

  const startDate = new Date(yearNumber, monthNumber - 1, 1);
  const endDate = new Date(yearNumber, monthNumber, 1);

  const summary = await Expense.aggregate([
    { $match: { date: { $gte: startDate, $lt: endDate } } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } }
  ]);

  res.json({ success: true, data: summary });
});