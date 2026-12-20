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
| `GET` | `/api/expenses/summary/:month/:year` | Retrieve a monthly expense summary |
| `GET` | `/api/categories` | List categories |
| `POST` | `/api/categories` | Create a category |
| `DELETE` | `/api/categories/:id` | Delete an unused category |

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

### Code0 Development Activities

Code0 (CodeZero) v2.3.5 was installed and activated in VS Code for the following repository-development activities. No code change or test result below is attributed to Code0 unless Code0 was actually used for that step.

1. **Repository setup and navigation:** Installed Code0 from the VS Code Marketplace and opened the repository through its repository graph and chat interfaces. Independently verified the workspace, Git status, and project structure with VS Code and Git. Final outcome: Code0 was available and the MERN repository was accessible from the extension.
2. **Project architecture review:** Used Code0's repository-navigation views to inspect the separation between React frontend code and Express/MongoDB backend code. Independently verified the relevant entry points and route/controller structure in the workspace. Final outcome: the implementation structure was documented accurately.
3. **Expense workflow review:** Used Code0's repository views to locate the expense API, expense form, and expense list components. Independently traced the create/list requests and validated the resulting UI behavior and persistence. Final outcome: expense creation and saved-expense retrieval were confirmed.
4. **Validation and documentation review:** Used the Code0 interface to revisit the project structure before updating setup and testing documentation. Independently ran the frontend build and checked backend API responses. Final outcome: setup instructions and the README were aligned with the working application.

### Other AI Assistance

The implementation work in this project was also assisted by **GitHub Copilot via Copilot SDK in VS Code**.
