Week – 1 : Project Skeleton & Environment Setup
MERN Stack – FutureXcel Internship Project (Built by Zaid Mughal)

Overview
This project represents Week 1 of my FutureXcel Full Stack Development Internship.
The goal for this week was to build a complete MERN stack project skeleton, including:
•	React frontend
•	Express.js backend
•	MongoDB database connection
•	Health testing APIs
•	Environment variable setup
•	Clean folder structure
This skeleton will serve as the foundation for building the full To-Do application in Week 2 and beyond.

Tech Stack
Frontend
•	React (Vite)
•	React Router DOM
•	Tailwind CSS
•	Fetch API for backend communication
Backend
•	Node.js
•	Express.js
•	Mongoose
•	CORS
•	dotenv
Database
•	MongoDB Atlas
•	Mongoose 

Project Folder Structure

W1/
│
├── backend/
│   ├── controllers/
│   │   └── testcontroller.js
│   ├── router/
│   │   └── testRouter.js
│   ├── schema/
│   │   └── testSchema.js
│   ├── db.js
│   ├── index.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   └── Index.jsx
    ├── .env
    └── package.json

Environment Variables Setup
Backend → /backend/.env
DB_URL=your_mongodb_connection_string
PORT=8000
Frontend → /frontend/.env
VITE_BACKEND_URL=http://localhost:8000

How to Run the Project
1 - Start Backend
cd backend
npm run dev (with the help of nodemon)
Backend will run on: http://localhost:8000


Start Frontend
cd frontend
npm run dev
Frontend will run on: http://localhost:5173

API Documentation
POST /health
Insert a new record.
Request Body:	
{
  "data": "Hello World"
}
Response:
{
  "data": {
    "_id": "65abf...",
    "data": "Hello World"
  }
}


GET /health
Returns all records from MongoDB.
Response:
{
  "data": [
    { "_id": "...", "data": "Sample 1" },
    { "_id": "...", "data": "Sample 2" }
  ]
}

Frontend Features Implemented (Week 1)
->	Fetches existing records from backend
->	Allows adding new data using input form
->	 Sends POST requests to backend
->	Displays MongoDB saved data live on UI
->	Clean React structure using components
->	Fully connected with backend via .env

Backend Features Implemented (Week 1)
->	Express server with CORS + JSON middleware
->	 MongoDB connection via Mongoose
->	 /health GET route → fetch records
->	 /health POST route → insert records
->	 Controller, Router & Schema structured properly
->	 Full environment variable support

What’s Next (Week 2 Preview)
•	Create To-Do schema
•	Add delete & update features
•	Build advanced UI
•	Connect UI with new APIs
•	Add loading states & validation
•	Improve project documentation

Author
Built by: Zaid Mughal
Internship Program: FutureXcel – Full Stack Development

