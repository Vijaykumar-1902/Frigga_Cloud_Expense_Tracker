import React, { useState, useEffect } from 'react';
import { getExpenses } from '../services/api';
import { format } from 'date-fns';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await getExpenses();
      setExpenses(response.data.data || response.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load expenses:', error);
      setLoading(false);
    }
  };

  const totalSpent = expenses.reduce((sum, item) => sum + (item.amount || 0), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      
      {/* Summary Card */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-sm font-medium text-gray-500 uppercase">Total Expenses</h2>
        <p className="text-3xl font-bold text-blue-600 mt-2">${totalSpent.toFixed(2)}</p>
      </div>

      {/* Recent Expenses Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">Recent Expenses</h2>
        </div>
        {loading ? (
          <p className="p-6 text-gray-500">Loading...</p>
        ) : expenses.length === 0 ? (
          <p className="p-6 text-gray-500">No expenses recorded yet. Go to Expenses to add one!</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {expenses.slice(0, 5).map((exp) => (
                <tr key={exp._id}>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {exp.date ? format(new Date(exp.date), 'MMM dd, yyyy') : 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{exp.description}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{exp.category?.name || 'General'}</td>
                  <td className="px-6 py-4 text-sm text-right font-semibold text-gray-900">${exp.amount?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;