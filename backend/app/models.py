from sqlalchemy import Column, Integer, String, ForeignKey
from .database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    email = Column(String, unique=True, nullable=False)

    password = Column(String, nullable=False)

    phone = Column(String, nullable=False)

    college = Column(String, nullable=False)


class Ride(Base):

    __tablename__ = "rides"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    source = Column(String, nullable=False)

    destination = Column(String, nullable=False)

    transport_type = Column(String, nullable=False)

    seats = Column(Integer, nullable=False)

    timing = Column(String, nullable=False)