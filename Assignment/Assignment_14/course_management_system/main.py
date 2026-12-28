from fastapi import FastAPI
from database import get_connection

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Course Management System API"}

@app.get("/courses")
def get_courses():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM courses")
    courses = cursor.fetchall()

    cursor.close()
    db.close()

    return courses

@app.get("/active-courses")
def get_active_courses():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM courses WHERE status='ACTIVE'")
    courses = cursor.fetchall()

    cursor.close()
    db.close()

    return courses

@app.get("/inactive-courses")
def get_inactive_courses():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM courses WHERE status='INACTIVE'")
    courses = cursor.fetchall()

    cursor.close()
    db.close()

    return courses

@app.get("/internship-courses")
def get_internship_courses():
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM courses WHERE category='INTERNSHIP'")
    courses = cursor.fetchall()

    cursor.close()
    db.close()

    return courses

