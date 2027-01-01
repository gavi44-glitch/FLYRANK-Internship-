# TASK API

A simple RESTful API for task management, built with **Node.js** and **Express.js**. This API supports basic CRUD operations and provides Swagger UI for API documentation.

## Tech Stack

- Node.js
- Express.js
- Swagger UI
- REST API

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- API information endpoint
- Health check endpoint
- Interactive API documentation using Swagger UI

## Task Structure

Each task contains the following properties:

| Property | Type | Description |
|---|---|---|
| `id` | Number | Unique task identifier |
| `task` | String | Task description |
| `done` | Boolean | Task completion status (`true` or `false`) |

Example:

```json
{
  "id": 1,
  "task": "task_1",
  "done": false
}
```

## API Endpoints

### General Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get API information |
| GET | `/health` | Check API health status |
| GET | `/docs` | Access Swagger UI documentation |

### Task Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

```bash
npm start
```

The API will run at:

```text
http://localhost:3000
```

## API Documentation

Swagger UI is available at:

```text
http://localhost:3000/docs
```

Use Swagger UI to explore and test the available API endpoints.

## Health Check

Send a GET request to:

```text
http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

## API Information

Send a GET request to:

```text
http://localhost:3000/
```

Expected response:

```json
{
  "name": "TASK API",
  "version": "1.0",
  "endpoints": ["/tasks"]
}
```
