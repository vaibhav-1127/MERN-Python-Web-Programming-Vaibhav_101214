from fastapi import FastAPI

import time

app = FastAPI()

@app.get("/courses/sync")
def get_courses_sync():
    print("Request started")
    time.sleep(3)
    print("Request completed")

    return {
        "courses": ["Python", "ReactJS", "MySQL"]
    }