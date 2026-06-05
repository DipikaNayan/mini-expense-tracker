Expense Tracker

Project Description
This project is a Full Stack Expense Tracker application built for the Mini Expense Tracker exercise.
The application helps users track their daily expenses by allowing them to add, delete, edit and filter expenses across different categories. It also provides spending insights through summary cards and pie chart. The goal of the project is to demonstrate full-stack development skills, including CRUD operations, REST API integration, data visualization, validation, filtering and responsive UI design.

Features

Expense Management
Add a new expense
Edit an existing expense
Delete an expense
View all expenses in a table

Dashboard and Analytics
Total amount spent this month
Highest single expense
Category-wise expense totals
Pie chart visualization of expenses by category

Filtering
Filter expenses by category
Filter expenses by custom date range
Reset filters with a single click

Validation
Amount must be greater than zero
Category is required
Future dates are not allowed
Note field validation

Additional Features
Export visible expenses as CSV
Loading state handling
Error state handling
Empty state messages
Responsive design for desktop and mobile devices
Automatic UI updates after add, edit, and delete operations
Smooth scrolling to the edit form when editing an expense

Live Demo
Frontend:https://bucolic-eclair-22d935.netlify.app

Backend:https://mini-expense-tracker-pe3n.onrender.com

Tech Stack
Frontend
React.js
Tailwind CSS
Axios
Recharts
React CSV

Backend
Node.js
Express.js

Database
MongoDB Atlas

Development Tools
Vite
Postman
Git & GitHub
Netlify (Frontend Hosting)
Render (Backend Hosting)

How to Run Locally

1. Clone the Repository

git clone https://github.com/DipikaNayan/mini-expense-tracker.git
cd mini-expense-tracker

2. Backend Setup

cd backend
npm install
npm run dev
The backend server will start on:
http://localhost:5000

3. Frontend Setup

Open a new terminal and run:
cd frontend
npm install
npm run dev
The frontend application will start on:
http://localhost:5173

4. Environment Variables
   Create a .env file inside the backend folder and add:
   MONGO_URI=your_mongodb_atlas_connection_string
   PORT=5000

API Documentation
Base API URL

https://mini-expense-tracker-pe3n.onrender.com/api

Get All Expenses

GET
/api/expenses

Query Parameters
Parameter Description
category Filter by category
startDate Filter from date
endDate Filter to date

Response
[
{
"_id": "123456",
"amount": 1200,
"category": "Bill",
"date": "2026-06-02",
"note": "Electricity Bill"
}
]

Create Expense

POST
/api/expenses
Request Body
{
"amount": 1200,
"category": "Bill",
"date": "2026-06-02",
"note": "Electricity bill"
}

Update Expense

PUT

/api/expenses/:id
Request Body
{
"amount": 1500,
"category": "Bill",
"date": "2026-06-04",
"note": "Updated Expense"
}

Delete Expense

DELETE

/api/expenses/:id

Expense Summary

GET

/api/expenses/summary
Response
{
"totalSpentThisMonth": 10000,
"highestExpense": 4000,
"categoryTotals": {
"Food": 3000,
"Bills": 2500,
"Medical": 1500
}
}

Repository Structure

This project follows a monorepo architecture containing both frontend and backend applications within a single GitHub repository.

Project Structure
mini-expense-tracker/
│
├── backend/
│ ├── config/
│ │ └── db.js
│ │
│ ├── controllers/
│ │ └── expenseController.js
│ │
│ ├── models/
│ │ └── Expense.js
│ │
│ ├── routes/
│ │ └── expenseRoutes.js
│ │
│ ├── server.js
│ ├── package.json
│ └── .env
│
├── frontend/
│ ├── public/
│ │
│ ├── src/
│ │ ├── assets/
│ │ ├── components/
│ │ │ ├── ExpenseChart.jsx
│ │ │ ├── ExpenseForm.jsx
│ │ │ ├── ExpenseList.jsx
│ │ │ ├── Filters.jsx
│ │ │ └── Summary.jsx
│ │ │
│ │ ├── pages/
│ │ │ └── Home.jsx
│ │ │
│ │ ├── services/
│ │ │ └── api.jsx
│ │ │
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ │
│ └── package.json
│
└── README.md

Challenges Faced
Implementing category and date-based filtering
Keeping summary cards and charts updated after CRUD operations
Making the pie chart responsive across screen sizes
Handling mobile responsiveness for large tables

Next Steps
If more time were available, I would extend the project with:
User authentication and authorization
Budget limits for each category
Dark mode support
Monthly and yearly reports

## Author

Dipika Nayan
Built as part of the Mini Expense Tracker Full Stack Exercise
