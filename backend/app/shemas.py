from pydantic import BaseModel, EmailStr, constr
from typing import Optional


class UserCreate(BaseModel):
    email: EmailStr
    name: constr(min_length=3, max_length=50)

    class Config:
        json_schema_extra = {
            "example": {"email": "user@example.com", "name": "John Doe"}
        }


class UserResponse(BaseModel):
    id: str
    email: EmailStr
    name: str

    class Config:
        orm_mode = True
        json_schema_extra = {
            "example": {
                "id": "a1b2c3d4",
                "email": "user@example.com",
                "name": "John Doe",
            }
        }


class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    name: Optional[constr(min_length=3, max_length=50)] = None

    class Config:
        json_schema_extra = {
            "example": {"email": "updated@example.com", "name": "Updated Name"}
        }
