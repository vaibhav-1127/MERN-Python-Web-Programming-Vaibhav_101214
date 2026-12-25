import asyncio

@app.get("/courses/async")
async def get_courses_async():
    print("Request started")
    await asyncio.sleep(3)
    print("Request completed")

    return {
        "courses": ["Python", "ReactJS", "MySQL"]
    }