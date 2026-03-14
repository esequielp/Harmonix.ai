import os
import shutil
from fastapi import FastAPI, File, UploadFile, Form, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import uuid

from audio_processor import process_audio

app = FastAPI(title="Vocal Harmony API")

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
OUTPUT_DIR = "outputs"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

@app.post("/api/generate")
async def generate_harmony(
    file: UploadFile = File(...),
    harmony_type: str = Form("trio") # "duo" or "trio"
):
    # Create a unique job ID
    job_id = str(uuid.uuid4())
    
    # Save uploaded file
    file_ext = os.path.splitext(file.filename)[1]
    input_path = os.path.join(UPLOAD_DIR, f"{job_id}{file_ext}")
    
    with open(input_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Process audio (In a real app, use Celery or BackgroundTasks for long tasks)
    # Here we do it synchronously for the MVP, but it might take time.
    output_files = process_audio(input_path, job_id, harmony_type, OUTPUT_DIR)
    
    return {
        "job_id": job_id,
        "status": "completed",
        "files": output_files
    }

@app.get("/api/download/{job_id}/{filename}")
async def download_file(job_id: str, filename: str):
    file_path = os.path.join(OUTPUT_DIR, job_id, filename)
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="audio/wav", filename=filename)
    return {"error": "File not found"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
