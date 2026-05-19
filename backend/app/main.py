from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import SessionLocal, engine
from .models import Base, User, Ride
from .schemas import (
    UserRegister,
    UserLogin,
    RideCreate
)
from .auth import (
    hash_password,
    verify_password,
    create_access_token
)

# CREATE DATABASE TABLES
Base.metadata.create_all(bind=engine)

# FASTAPI APP
app = FastAPI()

# CORS MIDDLEWARE
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DATABASE SESSION
def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# HOME ROUTE
@app.get("/")
def home():

    return {
        "message": "CampusRide Backend Running"
    }


# REGISTER ROUTE
@app.post("/register")
def register_user(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    hashed_pw = hash_password(user.password)

    new_user = User(
        name=user.name,
        email=user.email,
        password=hashed_pw,
        phone=user.phone,
        college=user.college
    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return {
        "message": "User registered successfully"
    }


# LOGIN ROUTE
@app.post("/login")
def login_user(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not existing_user:

        raise HTTPException(
            status_code=401,
            detail="Invalid email"
        )

    valid_password = verify_password(
        user.password,
        existing_user.password
    )

    if not valid_password:

        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    token = create_access_token(
        data={
            "user_id": existing_user.id
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }

# CREATE RIDE
@app.post("/rides")
def create_ride(
    ride: RideCreate,
    db: Session = Depends(get_db)
):

    new_ride = Ride(
        user_id=ride.user_id,
        source=ride.source,
        destination=ride.destination,
        transport_type=ride.transport_type,
        seats=ride.seats,
        timing=ride.timing
    )

    db.add(new_ride)

    db.commit()

    db.refresh(new_ride)

    return {
        "message": "Ride created successfully"
    }


# GET ALL RIDES
@app.get("/rides")
def get_rides(
    db: Session = Depends(get_db)
):

    rides = db.query(Ride).all()

    ride_data = []

    for ride in rides:

        user = db.query(User).filter(
            User.id == ride.user_id
        ).first()

        ride_data.append({

            "id": ride.id,

            "source": ride.source,

            "destination": ride.destination,

            "transport_type": ride.transport_type,

            "seats": ride.seats,

            "timing": ride.timing,

            "phone": user.phone if user else "",

            "user_id": ride.user_id
        })

    return ride_data

# MATCH RIDES
@app.get("/match-rides/{source}/{destination}")
def match_rides(
    source: str,
    destination: str,
    db: Session = Depends(get_db)
):

    matched_rides = db.query(Ride).filter(
        Ride.source.ilike(f"%{source}%"),
        Ride.destination.ilike(f"%{destination}%")
    ).all()

    result = []

    for ride in matched_rides:

        user = db.query(User).filter(
            User.id == ride.user_id
        ).first()

        result.append({

            "id": ride.id,

            "source": ride.source,

            "destination": ride.destination,

            "transport_type": ride.transport_type,

            "seats": ride.seats,

            "timing": ride.timing,

            "phone": user.phone if user else "",

            "user_id": ride.user_id
        })

    return result


@app.delete("/rides/{ride_id}")
def delete_ride(
    ride_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):

    ride = db.query(Ride).filter(
        Ride.id == ride_id
    ).first()

    if not ride:

        raise HTTPException(
            status_code=404,
            detail="Ride not found"
        )

    if ride.user_id != user_id:

        raise HTTPException(
            status_code=403,
            detail="You can only delete your own rides"
        )

    db.delete(ride)

    db.commit()

    return {
        "message": "Ride deleted successfully"
    }