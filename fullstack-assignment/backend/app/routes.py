
from fastapi import APIRouter, UploadFile
from uuid import uuid4
from .database import SessionLocal
from .models import Job
from .celery_worker import process_document

router = APIRouter()

@router.post("/upload")
async def upload(file: UploadFile):
    db = SessionLocal()
    job_id = str(uuid4())
    job = Job(id=job_id, filename=file.filename, status="queued")
    db.add(job)
    db.commit()
    process_document.delay(job_id, file.filename)
    return {"job_id": job_id}

@router.get("/jobs")
def jobs():
    db = SessionLocal()
    return db.query(Job).all()
