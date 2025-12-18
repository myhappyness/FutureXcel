Task Manager
Internship Project – FutureXcel
Project Overview
This project is a full-stack Task Manager developed during my internship at FutureXcel.
It allows users to create, update, delete, and track tasks with priority levels, due dates, and completion status.
The application follows a clean separation of frontend and backend and uses APIs for communication.

Tech Stack
Frontend
•	React.js (Vite)
•	Context API (Global State Management)
•	Tailwind CSS
•	Fetch API
Backend
•	Node.js
•	Express.js
•	MongoDB
•	Mongoose
•	dotenv
•	Nodemon

Core Features
•	Create tasks with title, description, priority, and due date
•	Update existing tasks
•	Delete tasks
•	Mark tasks as completed
•	Filter tasks by status and priority
•	Real-time UI updates using Context API
•	REST API integration with MongoDB
•	Clean date formatting for better readability

Project Structure
Root Directory
task-manager/
│
├── backend/
├── frontend/
├── README.md
└── .gitignore

Backend Structure
backend/
│
├── controllers/
│   └── tasksController.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── config/
│   └── db.js
│
├── middleware/
│   └── errorHandler.js
│
├── .env
├── server.js
└── package.json


Backend 
•	Handle all CRUD operations
•	Validate and process API requests
•	Connect and interact with MongoDB
•	Return structured JSON responses

Frontend Structure
frontend/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
|    |  ├── Dashboard.jsx
│   │   ├── ChartsSection.jsx
│   │   └── Sidebar.jsx
│   │
│   ├── context/
│   │   └── TaskContext.jsx
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
├── package.json
└── vite.config.js


Frontend 
•	User interface and interaction
•	Global state management using Context API
•	API communication with backend
•	Data filtering and UI updates

API Endpoints
Method	Endpoint	Description
GET	/api/tasks	Fetch all tasks
POST	/api/tasks	Create a new task
PUT	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id	Delete a task

Environment Variables
Backend .env
PORT=5000
MONGO_URI=localhost:27017

How to Run the Project
Backend
cd backend
npm install
npm run dev
Frontend
cd frontend
npm install
npm run dev

Learning Outcomes
•	Practical understanding of MERN architecture
•	REST API development and testing
•	State management using Context API
•	Backend error handling and debugging
•	Full-stack project structuring
•	Industry-level coding practices


