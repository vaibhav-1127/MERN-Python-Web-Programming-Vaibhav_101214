from fastapi import FastAPI

from pydantic import BaseModel

from database import get_connection

app = FastAPI();

class User(BaseModel):
    name: str
    email: str
    role: str

@app.get("/users")
def get_users():
    db = get_connection();

    try:
        cursor = db.cursor(dictionary=True)

        cursor.execute("select id, name, email, role from users")

        user = cursor.fetchall()

        return user
    finally:
        db.close()