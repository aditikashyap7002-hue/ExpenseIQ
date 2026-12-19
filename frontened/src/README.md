# ExpenseIQ - Expense Tracker

A full-stack web application to record daily expenses, organise them by category, and see the total spending instantly.

Live Website: https://expenseiq-9afl.onrender.com
Backend API: https://expenseiq-backend-u8u0.onrender.com/api/expenses

## Features
- Add an expense with name, amount and category
- View all expenses in a list
- Delete an expense
- Automatic total calculation
- Data saved on the backend, so it remains after refresh

## Technologies Used
- Frontend: React with Vite
- Backend: Node.js and Express
- Data storage: JSON file on the server
- Deployment: Render
- Version control: Git and GitHub

## Application Architecture
The React frontend sends requests to the Express backend using fetch.
The backend exposes REST API routes under /api/expenses for getting, adding and deleting expenses, and stores the data in a JSON file.

## Setup and Installation
1. Clone the repository: git clone <repository-url>
2. Install frontend dependencies: npm install
3. Install backend dependencies inside the backend folder: npm install

## How to Run
1. Start the backend: node server.js
2. Start the frontend: npm run dev
3. Open the local address shown in the terminal.

## Screenshots
The live website link above can be used for demonstration. Add an expense named headphones of Rs. 2000 to test the total calculation.

## AI Development Experience with Code0
I used the Code0 VS Code extension during development to understand the project structure, build components and debug issues. I verified every suggestion by running the application and testing the API response in the browser before accepting it.

### Tasks where Code0 helped
1. Component development: helped structure the expense form and list in App.jsx. I verified by adding and deleting expenses on the live site.
2. API creation: helped create Express routes for GET, POST and DELETE under /api/expenses. I verified by opening the API link and checking the JSON response.
3. Debugging deployment: helped find why expenses were not saving. The frontend was calling localhost instead of the deployed backend URL. After fixing the API base URL, expenses saved successfully.
4. Fixing configuration: helped correct the package.json scripts so Render could build and start the project.
5. Testing: helped validate API responses and total calculation with sample expenses.

## Known Limitations
Expenses are stored in MongoDB Atlas, so data stays saved after server restarts.
- There is no user login, so all visitors share the same expense list.