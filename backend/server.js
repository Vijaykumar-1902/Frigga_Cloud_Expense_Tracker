const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const cors = require('cors');

// Load env variables from backend/.env regardless of the terminal's working directory.
dotenv.config({ path: path.join(__dirname, '.env') });

// Initialize Express app
const app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS for cross-origin requests
app.use(cors());

// Import routes
const categories = require('./routes/categories');
const expenses = require('./routes/expenses');

// Mount routes
app.use('/api/categories', categories);
app.use('/api/expenses', expenses);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Expense Tracker API',
    version: '1.0.0',
    endpoints: {
      categories: '/api/categories',
      expenses: '/api/expenses',
      monthlySummary: '/api/expenses/summary/:month/:year'
    }
  });
});

// Error handler middleware (should be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    console.error(`Error: ${err.message}`);
    server.close(() => process.exit(1));
  });
};

startServer();

module.exports = app;