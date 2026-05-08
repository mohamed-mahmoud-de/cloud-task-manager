# Task Management System

A cloud-based task management application built with FastAPI and PostgreSQL, containerized with Docker and deployed on AWS.

## Features

- Create, Read, Update, and Delete tasks
- Task statuses: Pending, In Progress, Done
- Web-based frontend interface
- REST API with auto-generated docs at `/docs`

## Tech Stack

- **Backend**: Python / FastAPI
- **Database**: PostgreSQL 16
- **Containerization**: Docker & Docker Compose
- **Deployment**: AWS EC2

## Run Locally

### Prerequisites
- Docker and Docker Compose installed

### Steps

```bash
git clone <repository-url>
cd Cloud
docker-compose up --build
```

The app will be available at **http://localhost:8000**

API documentation (Swagger UI) at **http://localhost:8000/docs**

### Stop the app

```bash
docker-compose down
```

To also remove the database volume:

```bash
docker-compose down -v
```

## API Endpoints

| Method | Endpoint           | Description       |
|--------|--------------------|--------------------|
| GET    | /api/tasks         | List all tasks     |
| POST   | /api/tasks         | Create a new task  |
| GET    | /api/tasks/{id}    | Get a single task  |
| PUT    | /api/tasks/{id}    | Update a task      |
| DELETE | /api/tasks/{id}    | Delete a task      |

## Deploy on AWS EC2

1. Launch an EC2 instance (Amazon Linux 2 or Ubuntu)
2. SSH into the instance
3. Install Docker and Docker Compose:
   ```bash
   sudo yum update -y
   sudo yum install -y docker
   sudo service docker start
   sudo usermod -aG docker ec2-user
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   ```
4. Clone the repo and run:
   ```bash
   git clone <repository-url>
   cd Cloud
   docker-compose up -d --build
   ```
5. Open port **8000** in the EC2 Security Group (inbound rule)
6. Access the app at `http://<EC2-Public-IP>:8000`

## Project Structure

```
Cloud/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI application & routes
│   ├── models.py        # SQLAlchemy database models
│   ├── schemas.py       # Pydantic validation schemas
│   └── database.py      # Database connection setup
├── static/
│   ├── index.html       # Frontend UI
│   ├── style.css        # Styles
│   └── app.js           # Frontend logic
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
└── README.md
```
