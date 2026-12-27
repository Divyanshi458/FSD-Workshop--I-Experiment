# Experiment 10: MongoDB and Express Project

## Aim
To push a MongoDB and Express project to GitHub with a proper README.md, .gitignore, and clean folder structure.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Git and GitHub

## Project Structure
```text
Experiment-10/
├── models/
│   └── student.js
├── routes/
│   └── studentRoutes.js
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

## Installation
1. Install Node.js and MongoDB.
2. Install dependencies:
   npm install
3. Configure MongoDB URI in the .env file.
4. Start the application:
   npm start

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /students | Add a student |
| GET | /students | Get all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Conclusion
The MongoDB and Express project was organized with a clean folder structure, documented using README.md, configured with .gitignore, and pushed to GitHub.