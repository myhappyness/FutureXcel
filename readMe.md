Authentication System — Week 2 (FutureXcel Full Stack Development)
Built by Shadow

Project Overview
This project is the Week 2 task of the FutureXcel Full Stack Development Internship.
The goal of this task is to implement a secure user authentication system using a modern backend and frontend approach.
The system includes secure signup, secure login, password hashing, JWT token authentication, frontend form validation, protected routes, and a clean professional UI.

Tech Stack
Frontend
•	React (Vite)
•	TailwindCSS
•	Custom UI animations
•	LocalStorage for token handling
•	Fetch API for HTTP requests
Backend
•	Node.js with Express
•	MongoDB with Mongoose
•	bcrypt for password hashing
•	jsonwebtoken for JWT authentication
•	Custom middleware for validation and user protection

Project Structure
backend/
    Model/
        userModel.js
    Router/
        userRouter.js
    Controllers/
        userController.js
    MiddleWares/
        MiddleWares.js
    connectDB.js
    server.js

frontend/
    src/
        pages/Auth.jsx
        pages/Index.jsx
        App.jsx
        main.jsx

Authentication Features
1. User Signup
The signup endpoint allows new users to register with a username, email, and password.
The backend performs the following steps:
•	Validates all fields
•	Ensures username or email does not already exist
•	Hashes the password using bcrypt
•	Stores the user in MongoDB
•	Returns a success message

2. User Login
The login endpoint verifies user credentials:
•	Checks if the email is registered
•	Validates password using bcrypt.compare()
•	Generates a JWT token 
•	Sends the token back to the frontend

3. JWT Token System
A JWT token is created on login using the jsonwebtoken library.
The token:
•	Contains encrypted user data
•	Must be sent by the client in the Authorization header
•	Is stored on the frontend using localStorage

4. Protected Routes
A backend middleware verifies incoming tokens:
1.	Reads Authorization header
2.	Validates token using jsonwebtoken
3.	Allows or blocks access depending on verification
Only users with a valid token can access protected routes.

Frontend UI
Auth Page (Login and Signup)
The frontend includes a fully animated and professional authentication interface with:
•	A sliding panel design
•	Background SVGs
•	Form validation
•	Error messages
•	Mode switching between Login and Signup
Form validation includes:
•	Valid email format
•	Password strength check
•	Matching passwords on signup
•	Required fields

Login Logic
After a successful login:
•	The server response includes a JWT token
•	The token is saved in localStorage
•	The user is redirected to Index.jsx
If the token is missing or invalid, the user is automatically redirected back to the Auth page.

Dashboard Page
The Index page checks login status by verifying if a token exists.
If not logged in, the user is redirected back to Auth.
On successful login, the page shows a simple completion message for Week 2:
Congratulations. Week 2 Task at FutureXcel is completed successfully.

Backend Environment Variables
Create a .env file inside the backend folder:
PORT=8000
DB_URL=mongodb://localhost:27017/weekTwo
JWT_SECRET=your_jwt_secret_here

How to Run the Project
Backend Setup
cd backend
npm run dev
Frontend Setup
cd frontend
npm install
npm run dev

Requirements Covered (Week 2 Task)
•	Backend authentication routes
•	Password hashing using bcrypt
•	JWT token creation and validation
•	Frontend signup and login UI
•	Form validation and error handling
•	Token storage and protected routes
•	Explanation of localStorage security tradeoff

Conclusion
This project completes the Week 2 task for the FutureXcel Internship by implementing secure authentication with a polished user interface and proper backend validation. The system follows best practices for password protection and token-based authentication.

