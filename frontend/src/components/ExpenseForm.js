import React, { useEffect, useState } from 'react';
import { getCategories } from '../services/api';
import { format } from 'date-fns';

const ExpenseForm = ({ expense, onClose, onSubmit }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryError, setCategoryError] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      if (!Array.isArray(response.data.data)) {
        throw new Error('Unexpected response from categories API');
      }
      setCategories(response.data.data);
    } catch (error) {
      console.error('Failed to load categories:', error);
      setCategoryError('Failed to load categories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const amount = parseFloat(formData.get('amount'));
    const date = formData.get('date');
    const categoryId = formData.get('category');
    const description = formData.get('description').trim();

    if (Number.isFinite(amount) && amount >= 0.01 && categoryId && description) {
      const expenseData = { amount, date, category: categoryId, description };
      setSubmitError('');
      try {
        await onSubmit(expenseData);
        onClose();
      } catch (error) {
        console.error('Failed to save expense:', error);
        setSubmitError('Failed to save expense. Please try again.');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {expense ? 'Edit Expense' : 'Add New Expense'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Amount</label>
            <input
              type="number"
              name="amount"
              min="0.01"
              step="0.01"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input
              type="date"
              name="date"
              defaultValue={format(new Date(), 'yyyy-MM-dd')}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              name="category"
              disabled={loading || categories.length === 0}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">
                {loading ? 'Loading categories...' : 'Select a category'}
              </option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {categoryError && <p role="alert" className="mt-1 text-sm text-red-600">{categoryError}</p>}
            {!loading && !categoryError && categories.length === 0 && (
              <p className="mt-1 text-sm text-gray-600">Add a category before recording an expense.</p>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input
              type="text"
              name="description"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          {submitError && <p role="alert" className="mb-4 text-sm text-red-600">{submitError}</p>}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || categories.length === 0 || Boolean(categoryError)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;