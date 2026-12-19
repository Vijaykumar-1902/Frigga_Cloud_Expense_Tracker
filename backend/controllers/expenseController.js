const asyncHandler = require('express-async-handler');
const Expense = require('../models/Expense');

exports.getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find().populate('category');
  res.json({ success: true, data: expenses });
});

exports.createExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.create(req.body);
  const populated = await expense.populate('category');
  res.status(201).json({ success: true, data: populated });
});

exports.deleteExpense = asyncHandler(async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ success: true, data: {} });
});

exports.getMonthlySummary = asyncHandler(async (req, res) => {
  const { month, year } = req.params;
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0);

  const summary = await Expense.aggregate([
    { $match: { date: { $gte: startDate, $lte: endDate } } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } }
  ]);

  res.json({ success: true, data: summary });
});