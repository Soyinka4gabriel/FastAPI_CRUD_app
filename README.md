# FastAPI CRUD Application

A full-stack CRUD application built with FastAPI, SQLite, and vanilla JavaScript.

## Features

- Create, Read, Update, and Delete users
- RESTful API with FastAPI
- SQLite database
- Responsive frontend with Bootstrap
- Real-time data updates

## Tech Stack

**Backend:**
- FastAPI
- SQLAlchemy ORM
- SQLite
- Uvicorn
- Pydantic

**Frontend:**
- HTML5
- JavaScript (Vanilla)
- Bootstrap 4
- jQuery

## Project Structure

```
FastAPI_CRUD_app/
├── backend/
│   ├── app/
│   │   ├── app.py          # FastAPI application and routes
│   │   ├── db.py           # Database configuration
│   │   └── shemas.py       # Pydantic schemas
│   ├── main.py             # Application entry point
│   ├── pyproject.toml      # Dependencies
│   └── test.db             # SQLite database
└── frontend/
    ├── index.html          # Main UI
    └── script.js           # Frontend logic
```

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies (using uv or pip):
```bash
uv sync
```

3. Run the server:
```bash
python main.py
```

The API will be available at `http://127.0.0.1:8000`

### Frontend Setup

1. Open `frontend/index.html` in a web browser
2. Or use a local server:
```bash
cd frontend
python -m http.server 3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root endpoint |
| POST | `/users/` | Create a new user |
| GET | `/users/` | Get all users |
| GET | `/users/{user_id}` | Get a specific user |
| PUT | `/users/{user_id}` | Update a user |
| PATCH | `/users/{user_id}` | Partially update a user |
| DELETE | `/users/{user_id}` | Delete a user |

## Usage

1. Start the FastAPI backend server
2. Open the frontend in a browser
3. Click "Add New User" to create users
4. Use "Update" to modify existing users
5. Use "Delete" to remove users

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## Requirements

- Python 3.13+
- Modern web browser
