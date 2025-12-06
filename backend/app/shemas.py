from pydantic import BaseModel, EmailStr, constr
from typing import Optional


# Define a Pydantic model for user creation
class UserCreate(BaseModel):
    email: EmailStr
    name: constr(min_length=3, max_length=50)


# Define a Pydantic model for user response
class UserResponse(BaseModel):
    id: str
    email: EmailStr
    name: str

    class Config:
        orm_mode = True


# Define a Pydantic model for user update
class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    name: Optional[constr(min_length=3, max_length=50)] = None
