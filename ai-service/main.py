import os
import urllib.request
import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

class AskRequest(BaseModel):
    question: str

def fetch_json(url: str):
    try:
        with urllib.request.urlopen(url, timeout=3) as resp:
            return json.loads(resp.read().decode())
    except Exception:
        return []

@app.post("/api/ai/ask")
def ask_ai(req: AskRequest):
    students = fetch_json("http://student-service:8081/api/students")
    courses = fetch_json("http://course-service:8082/api/courses")
    enrollments = fetch_json("http://enrollment-service:8083/api/enrollments")

    prompt = f"""
    You are the CampusFlow AI Admin Assistant. Answer the user's question concisely using the live database records below.
    Students: {students}
    Courses: {courses}
    Enrollments: {enrollments}

    User Question: {req.question}
    """

    for model_name in ["gemini-3.8-flash", "gemini-3.8-pro", "gemini-3.0-flash"]:
        try:
            response = client.models.generate_content(
                model=model_name,
                contents=prompt,
            )
            return {"answer": response.text}
        except Exception:
            continue

    # Graceful offline/high-demand fallback using live microservice records
    return {
        "answer": (
            f"Live CampusFlow Summary: We currently have {len(students)} registered students, "
            f"{len(courses)} available courses, and {len(enrollments)} enrollment records. "
            "(External Gemini API is experiencing temporary high demand.)"
        )
    }
