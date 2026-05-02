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

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend setup
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
OWNER_EMAIL = os.environ.get('OWNER_EMAIL', 'rakeshchour701@gmail.com')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="Shivay Construction API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------------- Models ----------------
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


# ---------------- Email Helper ----------------
def _owner_email_html(lead: Lead) -> str:
    return f"""
    <div style="font-family: Arial, sans-serif; max-width:600px; margin:0 auto; border:1px solid #e5e7eb;">
      <div style="background:#0A2540; color:#fff; padding:24px;">
        <h2 style="margin:0; font-size:22px;">New Lead - Shivay Construction</h2>
        <p style="margin:4px 0 0; color:#FF6B1A; font-size:13px; letter-spacing:0.1em;">INQUIRY RECEIVED</p>
      </div>
      <table style="width:100%; border-collapse:collapse; padding:16px;">
        <tr><td style="padding:12px 20px; color:#6b7280; width:35%;">Name</td><td style="padding:12px 20px; font-weight:bold; color:#111;">{lead.name}</td></tr>
        <tr style="background:#f9fafb;"><td style="padding:12px 20px; color:#6b7280;">Phone</td><td style="padding:12px 20px; font-weight:bold; color:#111;">{lead.phone}</td></tr>
        <tr><td style="padding:12px 20px; color:#6b7280;">Project Type</td><td style="padding:12px 20px; font-weight:bold; color:#111;">{lead.project_type}</td></tr>
        <tr style="background:#f9fafb;"><td style="padding:12px 20px; color:#6b7280;">Message</td><td style="padding:12px 20px; color:#111;">{lead.message or '-'}</td></tr>
        <tr><td style="padding:12px 20px; color:#6b7280;">Received</td><td style="padding:12px 20px; color:#111;">{lead.created_at.strftime('%d %b %Y, %H:%M UTC')}</td></tr>
      </table>
      <div style="background:#0A2540; color:#9ca3af; padding:16px; text-align:center; font-size:12px;">
        Shivay Construction · Chhindwara, MP · +91 8878887207
      </div>
    </div>
    """


async def send_lead_email(lead: Lead) -> bool:
    if not RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not set - skipping email")
        return False
    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [OWNER_EMAIL],
            "subject": f"New Lead: {lead.name} - {lead.project_type}",
            "html": _owner_email_html(lead),
        }
        result = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Lead email sent: {result.get('id') if isinstance(result, dict) else result}")
        return True
    except Exception as e:
        logger.error(f"Failed to send lead email: {e}")
        return False


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "Shivay Construction API", "status": "ok"}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    email_ok = await send_lead_email(lead)
    lead.email_sent = email_ok

    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads():
    leads = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for l in leads:
        if isinstance(l.get('created_at'), str):
            try:
                l['created_at'] = datetime.fromisoformat(l['created_at'])
            except ValueError:
                l['created_at'] = datetime.now(timezone.utc)
    return leads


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
