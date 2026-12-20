import React, { useState, useEffect } from 'react';
import { getExpenses, createExpense, deleteExpense } from '../services/api';
import ExpenseForm from './ExpenseForm';
import { format } from 'date-fns';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await getExpenses();
      if (!Array.isArray(response.data.data)) {
        throw new Error('Unexpected response from expenses API');
      }
      setExpenses(response.data.data);
      setError('');
    } catch (error) {
      console.error('Failed to load expenses:', error);
      setError('Failed to load expenses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateExpense = async (expenseData) => {
    await createExpense(expenseData);
    await fetchExpenses();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await deleteExpense(id);
        await fetchExpenses();
      } catch (error) {
        console.error('Failed to delete expense:', error);
        setError(error.response?.data?.error || 'Failed to delete expense. Please try again.');
      }
    }
  };

  const handleAddExpense = () => {
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Expenses</h2>
        <button
          onClick={handleAddExpense}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add Expense
        </button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p role="alert" className="text-red-600">{error}</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-sm text-gray-500 text-center">
                    No expenses found.
                  </td>
                </tr>
              ) : expenses.map((expense) => (
                <tr key={expense._id}>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {expense.date ? format(new Date(expense.date), 'MMM dd, yyyy') : 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{expense.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{expense.category?.name || 'General'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-right">${expense.amount?.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <button
                      onClick={() => handleDelete(expense._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {showForm && (
        <ExpenseForm onClose={handleCloseForm} onSubmit={handleCreateExpense} />
      )}
    </div>
  );
};

export default ExpenseList;