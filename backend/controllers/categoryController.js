const asyncHandler = require('express-async-handler');
const Category = require('../models/Category');
const Expense = require('../models/Expense');

exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find();
  res.json({ success: true, data: categories });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json({ success: true, data: category });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  const expenseCount = await Expense.countDocuments({ category: req.params.id });
  if (expenseCount > 0) {
    const error = new Error('Category cannot be deleted because expenses are assigned to it');
    error.statusCode = 409;
    throw error;
  }

  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) {
    const error = new Error('Category not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, data: {} });
});