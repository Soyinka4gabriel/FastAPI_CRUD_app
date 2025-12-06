# FastAPI SQLite REST API

A simple REST API built with FastAPI and SQLite for user management operations.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete users
- **SQLite Database**: Lightweight database with SQLAlchemy ORM
- **Data Validation**: Pydantic models with email validation
- **UUID Primary Keys**: Unique identifiers for all users
- **Async Support**: FastAPI's async capabilities for better performance

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root endpoint |
| POST | `/users/` | Create a new user |
| GET | `/users/` | Get all users (with pagination) |
| GET | `/users/{user_id}` | Get a specific user |
| PUT | `/users/{user_id}` | Update a user (full update) |
| PATCH | `/users/{user_id}` | Update a user (partial update) |
| DELETE | `/users/{user_id}` | Delete a user |

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd FastAPI_SQLite_RestAPI
```

2. Install dependencies using uv:
```bash
uv sync
```

## Usage

1. Start the development server:
```bash
python main.py
```

2. The API will be available at `http://localhost:8000`

3. Access the interactive API documentation at `http://localhost:8000/docs`

## Project Structure

```
FastAPI_SQLite_RestAPI/
├── app/
│   ├── app.py          # FastAPI application and routes
│   ├── db.py           # Database models and configuration
│   └── shemas.py       # Pydantic schemas for validation
├── main.py             # Application entry point
├── pyproject.toml      # Project dependencies
├── test.db             # SQLite database file
└── README.md           # Project documentation
```

## Data Models

### User
- `id`: String (UUID, Primary Key)
- `name`: String (3-50 characters)
- `email`: EmailStr (Unique)

## Example Usage

### Create a User
```bash
curl -X POST "http://localhost:8000/users/" \
     -H "Content-Type: application/json" \
     -d '{"name": "John Doe", "email": "john@example.com"}'
```

### Get All Users
```bash
curl -X GET "http://localhost:8000/users/"
```

### Get User by ID
```bash
curl -X GET "http://localhost:8000/users/{user_id}"
```

### Update User
```bash
curl -X PUT "http://localhost:8000/users/{user_id}" \
     -H "Content-Type: application/json" \
     -d '{"name": "Jane Doe", "email": "jane@example.com"}'
```

### Delete User
```bash
curl -X DELETE "http://localhost:8000/users/{user_id}"
```

## Requirements

- Python 3.13+
- FastAPI 0.122.0+
- SQLAlchemy 2.0.44+
- Pydantic 2.12.5+
- Uvicorn 0.38.0+

## License

This project is open source and available under the [MIT License](LICENSE).