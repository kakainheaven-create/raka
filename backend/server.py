from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
OWNER_EMAIL = os.environ.get('OWNER_EMAIL', 'rakeshchour701@gmail.com')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="Shivay Construction API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------- Shared email helper ----------
async def send_notification_email(subject: str, html: str) -> bool:
    if not RESEND_API_KEY:
        return False
    try:
        params = {"from": SENDER_EMAIL, "to": [OWNER_EMAIL], "subject": subject, "html": html}
        await asyncio.to_thread(resend.Emails.send, params)
        return True
    except Exception as e:
        logger.error(f"Email send failed: {e}")
        return False


def _row(k, v):
    return f"<tr><td style='padding:10px 20px; color:#6b7280; width:35%;'>{k}</td><td style='padding:10px 20px; font-weight:bold; color:#111;'>{v or '-'}</td></tr>"


def _html_template(title: str, rows: str) -> str:
    return f"""
    <div style='font-family: Arial, sans-serif; max-width:600px; margin:0 auto; border:1px solid #e5e7eb;'>
      <div style='background:#0A2540; color:#fff; padding:24px;'>
        <h2 style='margin:0; font-size:22px;'>{title}</h2>
        <p style='margin:4px 0 0; color:#FF6B1A; font-size:13px; letter-spacing:0.1em;'>SHIVAY CONSTRUCTION</p>
      </div>
      <table style='width:100%; border-collapse:collapse;'>{rows}</table>
      <div style='background:#0A2540; color:#9ca3af; padding:16px; text-align:center; font-size:12px;'>
        Shivay Construction · Chhindwara, MP · +91 8878887207
      </div>
    </div>"""


# ---------- Models ----------
class LeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=20)
    project_type: str = Field(min_length=1, max_length=100)
    message: Optional[str] = Field(default="", max_length=2000)


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    project_type: str
    message: str = ""
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class CareerCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=20)
    email: Optional[str] = Field(default="", max_length=120)
    role: str = Field(min_length=1, max_length=100)
    experience: Optional[str] = Field(default="", max_length=50)
    resume_link: Optional[str] = Field(default="", max_length=500)
    cover_note: Optional[str] = Field(default="", max_length=2000)


class CareerApplication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: str = ""
    role: str
    experience: str = ""
    resume_link: str = ""
    cover_note: str = ""
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class RentalCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=20)
    machine: str = Field(min_length=1, max_length=100)
    duration: str = Field(min_length=1, max_length=100)
    location: str = Field(min_length=1, max_length=200)
    notes: Optional[str] = Field(default="", max_length=1000)


class RentalInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    machine: str
    duration: str
    location: str
    notes: str = ""
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class RealEstateCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=20)
    interest: str = Field(min_length=1, max_length=100)
    budget: Optional[str] = Field(default="", max_length=50)
    location: Optional[str] = Field(default="", max_length=200)
    message: Optional[str] = Field(default="", max_length=1000)


class RealEstateInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    interest: str
    budget: str = ""
    location: str = ""
    message: str = ""
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class QuotationCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=20)
    project_type: str = Field(min_length=1, max_length=100)
    budget: Optional[str] = Field(default="", max_length=50)
    location: Optional[str] = Field(default="", max_length=200)
    details: Optional[str] = Field(default="", max_length=2000)


class Quotation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    project_type: str
    budget: str = ""
    location: str = ""
    details: str = ""
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- Helper ----------
async def _save_and_notify(collection: str, obj, title: str, rows_dict: dict):
    rows = "".join(_row(k, v) for k, v in rows_dict.items())
    email_ok = await send_notification_email(title, _html_template(title, rows))
    obj.email_sent = email_ok
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db[collection].insert_one(doc)
    return obj


async def _list(collection: str, limit: int = 500):
    items = await db[collection].find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for it in items:
        if isinstance(it.get('created_at'), str):
            try:
                it['created_at'] = datetime.fromisoformat(it['created_at'])
            except ValueError:
                it['created_at'] = datetime.now(timezone.utc)
    return items


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Shivay Construction API", "status": "ok"}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    return await _save_and_notify("leads", lead, f"New Lead: {lead.name} - {lead.project_type}", {
        "Name": lead.name, "Phone": lead.phone, "Project Type": lead.project_type, "Message": lead.message,
    })


@api_router.get("/leads", response_model=List[Lead])
async def list_leads():
    return await _list("leads")


@api_router.post("/careers", response_model=CareerApplication)
async def create_career(payload: CareerCreate):
    app_obj = CareerApplication(**payload.model_dump())
    return await _save_and_notify("careers", app_obj, f"New Career Application: {app_obj.name} - {app_obj.role}", {
        "Name": app_obj.name, "Phone": app_obj.phone, "Email": app_obj.email, "Role": app_obj.role,
        "Experience": app_obj.experience, "Resume Link": app_obj.resume_link, "Cover Note": app_obj.cover_note,
    })


@api_router.get("/careers", response_model=List[CareerApplication])
async def list_careers():
    return await _list("careers")


@api_router.post("/rental-inquiries", response_model=RentalInquiry)
async def create_rental(payload: RentalCreate):
    r = RentalInquiry(**payload.model_dump())
    return await _save_and_notify("rental_inquiries", r, f"Rental Inquiry: {r.machine} - {r.name}", {
        "Name": r.name, "Phone": r.phone, "Machine": r.machine, "Duration": r.duration,
        "Location": r.location, "Notes": r.notes,
    })


@api_router.get("/rental-inquiries", response_model=List[RentalInquiry])
async def list_rentals():
    return await _list("rental_inquiries")


@api_router.post("/real-estate-inquiries", response_model=RealEstateInquiry)
async def create_real_estate(payload: RealEstateCreate):
    r = RealEstateInquiry(**payload.model_dump())
    return await _save_and_notify("real_estate_inquiries", r, f"Real Estate Inquiry: {r.interest} - {r.name}", {
        "Name": r.name, "Phone": r.phone, "Interest": r.interest, "Budget": r.budget,
        "Location": r.location, "Message": r.message,
    })


@api_router.get("/real-estate-inquiries", response_model=List[RealEstateInquiry])
async def list_real_estate():
    return await _list("real_estate_inquiries")


@api_router.post("/quotations", response_model=Quotation)
async def create_quotation(payload: QuotationCreate):
    q = Quotation(**payload.model_dump())
    return await _save_and_notify("quotations", q, f"Quotation Request: {q.project_type} - {q.name}", {
        "Name": q.name, "Phone": q.phone, "Project Type": q.project_type, "Budget": q.budget,
        "Location": q.location, "Details": q.details,
    })


@api_router.get("/quotations", response_model=List[Quotation])
async def list_quotations():
    return await _list("quotations")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
