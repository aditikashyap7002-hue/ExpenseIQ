# ExpenseIQ

A full stack expense tracker app to manage daily expenses easily.

![Screenshot](screenshot.png)

## Features
- Add daily expenses
- View all expenses
- Delete expenses
- Clean and simple interface

## Project Structure
- frontened - Frontend code
- backend - Backend code

## Tech Stack
- HTML, CSS, JavaScript
- Node.js, Express
- MongoDB

## How to Run
1. Open terminal in backend folder
2. Run npm install
3. Run node server.js
4. Open frontened/index.html in browser
   ## Live Website
https://expenseiq-9afl.onrender.com

## Application Architecture
The frontend sends requests to the Express backend API under /api/expenses for getting, adding and deleting expenses. The backend stores the data and returns JSON responses.

## AI Development Experience with Code0
I installed the CodeZero AI IDE extension in VS Code and used it during development to understand the project structure and debug issues. I verified every suggestion by running the application and testing it myself before accepting it.

### Tasks where Code0 helped
1. Understanding the project: helped me understand how the frontend and backend folders connect. I verified by running both and checking the app in the browser.
2. Component development: helped structure the expense form and expense list. I verified by adding and deleting expenses on the live website.
3. API creation: helped create Express routes for GET, POST and DELETE. I verified by opening the API link and checking the JSON response.
4. Debugging deployment: helped find why expenses were not saving. The frontend was calling localhost instead of the deployed backend URL. After fixing it, expenses saved successfully.
5. Fixing configuration: helped correct package.json so Render could build and start the project. I verified with a successful deployment.

## Known Limitations
- Expenses are stored in MongoDB Atlas, so data stays saved after server restarts.
- There is no user login, so all visitors share the same expense list.


Made by Aditi
