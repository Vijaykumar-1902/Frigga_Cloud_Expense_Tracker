import React, { useState, useEffect } from 'react';
import { getCategories, createCategory, deleteCategory } from '../services/api';
import { format } from 'date-fns';

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');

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
      setError('');
    } catch (error) {
      console.error('Failed to load categories:', error);
      setError('Failed to load categories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name').trim();
    const budget = parseFloat(formData.get('budget'));

    if (!name || !Number.isFinite(budget) || budget <= 0) {
      setFormError('Enter a category name and a budget greater than zero.');
      return;
    }

    try {
      await createCategory({ name, budget });
      e.target.reset();
      setFormError('');
      await fetchCategories();
    } catch (err) {
      console.error('Failed to save category:', err);
      setFormError(err.response?.data?.error || 'Failed to save category. Please try again.');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await deleteCategory(id);
        await fetchCategories();
      } catch (err) {
        console.error('Failed to delete category:', err);
        setError(err.response?.data?.error || 'Failed to delete category. Please try again.');
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Categories</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p role="alert" className="text-red-600">{error}</p>
      ) : (
        <div className="space-y-4">
          <form onSubmit={handleAddCategory} className="bg-white p-4 rounded-lg shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Category Name</label>
                <input
                  type="text"
                  name="name"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Budget</label>
                <input
                  type="number"
                  name="budget"
                  step="0.01"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            {formError && <p role="alert" className="mt-3 text-sm text-red-600">{formError}</p>}
            <button
              type="submit"
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Add Category
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <div key={category._id} className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-medium">{category.name}</h3>
                <p className="text-gray-600">Budget: ${category.budget.toFixed(2)}</p>
                <p className="text-sm text-gray-500">
                  Created: {format(new Date(category.createdAt), 'MMM dd, yyyy')}
                </p>
                <div className="mt-3 flex space-x-2">
                  <button
                    onClick={() => handleDeleteCategory(category._id)}
                    className="flex-1 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManager;