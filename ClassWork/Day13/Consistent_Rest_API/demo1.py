from fastapi import FastAPI
from fastapi import Request
from pydantic import BaseModel
from database import get_connection
from dotenv import load_dotenv
import os
from utils import success, error
import uvicorn

load_dotenv()
app = FastAPI()

class User(BaseModel):
    name: str
    email: str 
    role: str

@app.middleware("http")
async def database_middleware(request: Request, call_next):
    db = get_connection()
    print("Database connected")
    request.state.db = db

    try:
        response = await call_next(request)
        return response
    finally:
        db.close()
        print("Database connection returned to pool")

@app.get("/users")
def get_users(request: Request):
    db = request.state.db

    with db.cursor() as cursor:
        sql = "select id, name, email, role from users"
        cursor.execute(sql)
        users = cursor.fetchall()

        if users:
            return success(users)
        else:
            return error("User not found")

if __name__ == "__main__":
    uvicorn.run("demo1:app", 
    port=int(os.getenv("PORT", 5000)), 
    reload=True)