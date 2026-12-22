# Get It Done - Task Manager App

A simple Task Manager App built with React, Node.js, Express, MongoDB and Docker.
Add, delete and mark tasks as Done. Deployed on AWS EC2 with CI/CD using GitHub Actions.

**Live Demo:** http://32.237.98.88:3000
**GitHub Repo:** https://github.com/rinsha-coder/task-app

## Technologies Used

- Frontend: React
- Backend: Node.js, Express.js
- Database: MongoDB
- Containerization: Docker
- CI/CD: GitHub Actions
- Cloud: AWS EC2 (Ubuntu)

## Project Structure
Project Structure:

- frontend/ - React frontend + Dockerfile
- backend/ - Node.js + Express backend + Dockerfile
- .github/workflows/ - CI/CD workflow (deploy.yml)
- README.md

How to Run Locally

1. Clone the repo:
git clone https://github.com/rinsha-coder/task-app.git
cd task-app

2. Run with Docker:
MongoDB: docker run -d --name mongo -p 27017:27017 mongo
Backend: docker build -t task-app-backend ./backend
Backend run: docker run -d --name task-app-backendcontainer -p 5000:5000 -e MONGO_URI=mongodb://localhost:27017/taskdb task-app-backend
Frontend: docker build -t task-app-frontend ./frontend
Frontend run: docker run -d --name task-app-frontendcontainer -p 3000:3000 task-app-frontend

3. Open in browser:
http://localhost:3000

Environment Variables

MONGO_URI - MongoDB connection string, e.g. mongodb://localhost:27017/taskdb

CI/CD Pipeline

1. Code change cheythu main branch ilekku git push cheyyu
2. GitHub Actions automatic aayi Docker images build cheyyum
3. Docker Hub ilekku push cheyyum
4. EC2 server il SSH cheythu pudiya images pull cheythu containers restart cheyyum
5. Live site il changes kaanam

Features

- Task add cheyyam
- Task delete cheyyam
- Task Done / Pending aayi mark cheyyam
- Total / Done / Pending count + progress bar
