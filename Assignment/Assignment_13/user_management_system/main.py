
from fastapi import FastAPI
from pydantic import BaseModel
from database import get_connection

app = FastAPI()

class User(BaseModel):
    name: str
    email: str
    role: str

@app.get("/users")
def get_users():
    db = get_connection()

    try:
        cursor = db.cursor(dictionary=True)

        cursor.execute("SELECT id, name, email, role FROM users")

        users = cursor.fetchall()

        cursor.close()

        return users

    finally:
        db.close()


@app.get("/admins")
def get_admins():
    db = get_connection()

    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT id, name, email, role FROM users WHERE role = 'ADMIN'")
        users = cursor.fetchall()
        cursor.close()
        return users

    finally:
        db.close()


@app.get("/staff")
def get_staff():
    db = get_connection()

    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT id, name, email, role FROM users WHERE role = 'STAFF'")
        users = cursor.fetchall()
        cursor.close()
        return users

    finally:
        db.close()


@app.get("/students")
def get_students():
    db = get_connection()

    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT id, name, email, role FROM users WHERE role = 'STUDENT'")
        users = cursor.fetchall()
        cursor.close()
        return users

    finally:
        db.close()
