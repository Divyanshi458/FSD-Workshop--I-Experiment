# Experiment 12 – Student Management System

## Aim
Create a Student Management System using React, Express and MongoDB, Dockerize the application, and deploy it on Render.

## Technologies
- React and Vite – frontend
- Node.js and Express – backend/API
- MongoDB and Mongoose – database
- Docker and Docker Compose – containerization
- Render – cloud deployment

## Features
- Add a student
- View all students
- Update student details
- Delete a student
- Prevent duplicate roll numbers

## Project structure
```text
Experiment-12/
├── client/
│   ├── src/App.jsx
│   ├── src/App.css
│   ├── src/main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── server.js
│   └── package.json
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
└── README.md
```

## Run locally without Docker
1. Install Node.js and MongoDB.
2. Start MongoDB on your computer.
3. In a terminal:
   ```bash
   cd server
   npm install
   ```
4. Set `MONGO_URI` to your local MongoDB connection string.
   - PowerShell: `$env:MONGO_URI="mongodb://127.0.0.1:27017/student_management"`
   - macOS/Linux: `export MONGO_URI="mongodb://127.0.0.1:27017/student_management"`
5. In the server folder, run `npm start`.
6. In another terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
7. Open http://localhost:5173.

## Run using Docker
Make sure Docker Desktop is running, then run these commands from the project root:
```bash
docker compose build
docker compose up -d
docker compose ps
docker compose logs app
```
Open http://localhost:5000. The application and MongoDB run in separate containers. MongoDB data is stored in the `mongo-data` volume.

To stop the containers:
```bash
docker compose down
```
To also remove the database volume (this permanently deletes its stored data):
```bash
docker compose down -v
```

## Deploy on Render
1. Push this project to a GitHub repository.
2. Create a MongoDB database in MongoDB Atlas and allow network access as appropriate for your deployment.
3. In Render, create a new **Web Service** and connect the GitHub repository.
4. Select the **Docker** runtime. Set the root directory to the folder containing this Dockerfile if the repository contains multiple experiments.
5. Add the environment variable `MONGO_URI` with your MongoDB Atlas connection string. Do not commit real credentials to GitHub.
6. Deploy. Render supplies the `PORT` environment variable; the server listens on `0.0.0.0`.

Note: Render deployment uses the hosted MongoDB Atlas database. The local MongoDB service in `docker-compose.yml` is for local Docker testing and is not used by Render.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend health |
| POST | `/api/students` | Add a student |
| GET | `/api/students` | Get all students |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Expected result
A responsive Student Management System is available locally and can be deployed as a Docker-based web service on Render.
