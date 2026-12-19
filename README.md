# Frigga Cloud Expense Tracker

A full-stack expense tracker for recording expenses, organizing them by category, and viewing spending totals. The React frontend communicates with an Express REST API, which stores data in MongoDB through Mongoose.

**Repository:** [Vijaykumar-1902/Frigga_Cloud_Expense_Tracker](https://github.com/Vijaykumar-1902/Frigga_Cloud_Expense_Tracker)

## Features

- View total spending and recent expenses on the dashboard.
- Create, list, and delete expenses with an amount, date, category, and description.
- Create and manage categories with budgets.
- Retrieve monthly expense summaries through the API.
- Persist application data in MongoDB.

## Technology Stack

- **Frontend:** React 18, React Router, Vite, Axios, Tailwind CSS, date-fns.
- **Backend:** Node.js, Express, Mongoose, dotenv, cors.
- **Database:** MongoDB Atlas or a local MongoDB instance.

## Architecture

```text
React app (Vite, port 3000)
        |
        | Axios requests to /api
        v
Vite development proxy
        |
        v
Express REST API (port 5000)
        |
        | Mongoose
        v
MongoDB Atlas or local MongoDB
```

The API is organized into routes, controllers, and Mongoose models. The frontend uses the same-origin `/api` path; during development Vite proxies these requests to the backend on port `5000`.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/expenses` | List expenses |
| `POST` | `/api/expenses` | Create an expense |
| `DELETE` | `/api/expenses/:id` | Delete an expense |
| `GET` | `/api/expenses/summary/:month/:year` | Get a monthly summary |
| `GET` | `/api/categories` | List categories |
| `POST` | `/api/categories` | Create a category |
| `DELETE` | `/api/categories/:id` | Delete a category |

## Requirements

- Node.js and npm.
- MongoDB Atlas, or MongoDB running locally.

## Setup and Run

### 1. Configure and start the backend

In PowerShell:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGO_URI` to your own MongoDB connection string. Do not commit this file or share its credentials. The example file contains placeholders only.

Start the API from the `backend` directory:

```powershell
npm run dev
```

The server connects to MongoDB before listening on port `5000`.

### 2. Start the frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Keep both development servers running while using the app.

### 3. Build the frontend

From the `frontend` directory:

```powershell
npm run build
```

## Screenshots

### Dashboard

![Expense Tracker dashboard showing total and recent expenses](screenshots/dashboard.png)

### Expenses

![Expenses page with the expense list and Add Expense button](screenshots/expenses.png)

### Categories

![Categories page showing category budgets](screenshots/categories.png)

## AI Development Experience

The AI assistance documented for this project used **GitHub Copilot via Copilot SDK in VS Code**. This section does not claim Code0 usage.

1. **MongoDB startup troubleshooting:** Used AI assistance to trace environment loading and database startup behavior. Verified by starting the backend and checking its database-backed API responses.
2. **Expense list data handling:** Used AI assistance to correct how the frontend reads the API response envelope. Verified by loading the saved expenses in the UI.
3. **Expense form integration:** Used AI assistance to connect form submission to the create-expense API and handle category loading and validation. Verified through the frontend build and application behavior.
4. **API and persistence checks:** Used AI assistance to validate expense and category API behavior. Confirmed the existing records remained available after refresh.
5. **Setup and architecture documentation:** Used AI assistance to document the local run steps, API structure, and Vite proxy. Verified the frontend production build and local API responses.
