from pydantic import BaseModel, EmailStr


class UserRegister(BaseModel):

    name: str
    email: EmailStr
    password: str
    phone: str
    college: str


class UserLogin(BaseModel):

    email: EmailStr
    password: str


class RideCreate(BaseModel):

    user_id: int
    source: str
    destination: str
    transport_type: str
    seats: int
    timing: str