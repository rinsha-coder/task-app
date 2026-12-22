# TaskFlow - Full-Stack Task Management Application

## 1. Overview

TaskFlow is a full-stack task management web application.
Users can create, view, update, and delete tasks, mark tasks
as completed, and track their overall progress.

The application is containerized using Docker and deployed
automatically to AWS EC2 using a CI/CD pipeline built with
GitHub Actions.

**Live Application:** http://32.237.98.88:3000

## 2. Technologies Used

| Layer | Technology |
| --- | --- |
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Cloud / Deployment | AWS EC2 |
| Image Registry | Docker Hub |

## 3. Project Structure

task-app /
- frontend / React frontend
- - src /
- - Dockerfile
- backend / Node.js backend
- - server.js
- - Dockerfile
- docker-compose.yml
- .github / workflows / ci-cd.yml

## 4. How to Run Locally


git clone https://github.com/rinsha-coder/task-app.git
cd task-app
docker compose up --build

## 5. Environment Variables

Backend - MONGO_URI is mongodb://mongo:27017/taskdb
Backend - PORT is 5001
Frontend - REACT_APP_API_URL is http://localhost:5000

## 6. CI/CD Pipeline

Pipeline file is .github/workflows/ci-cd.yml

On every push to main branch:
1. GitHub Actions checks out the code
2. Frontend and backend Docker images are built
3. Images are pushed to Docker Hub
4. GitHub Actions connects to EC2 using SSH
5. EC2 pulls latest images and redeploys containers

## 7. AWS EC2 Deployment

1. Launched EC2 instance Ubuntu 22.04 on AWS
2. Installed Docker and Docker Compose
3. Cloned repository on EC2
4. Configured GitHub Secrets for Docker Hub and EC2 SSH
5. On every push to main, Actions builds and pushes images, then EC2 redeploys
6. Verified using docker ps, frontend backend and MongoDB are running

Security Group Rules:
Port 22 - SSH access
Port 3000 - Frontend
Port 5000 - Backend API

## 8. Features

- Add a new task
- View all tasks
- Mark task as completed or pending
- Delete a task
- View Total Completed Pending count
- Progress bar showing completion percentage

## 9. Deployment Verification

Made a small code change and pushed to main branch.
GitHub Actions triggered automatically.
Built and pushed new images to Docker Hub.
EC2 pulled new images and redeployed containers.
Verified updated application on live URL.
This confirms full pipeline runs automatically on every push.
