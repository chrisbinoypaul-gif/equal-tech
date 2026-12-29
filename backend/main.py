import os
import re
from io import BytesIO
from typing import Dict, List, Tuple

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pypdf import PdfReader

app = FastAPI(title="EQUAL-TECH API", version="1.0.0")

frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
allowed_origins = [origin.strip() for origin in frontend_origin.split(",") if origin.strip()]
allowed_origins += ["http://localhost:5173", "http://127.0.0.1:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(allowed_origins)),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

OCCUPATIONS = [
    "scientist", "doctor", "engineer", "teacher", "nurse", "pilot",
    "police officer", "farmer", "astronaut", "programmer", "researcher",
    "chef", "architect", "mechanic", "artist", "president"
]
LEADERSHIP = [
    "leader", "manager", "director", "president", "captain", "chief",
    "head", "chairperson", "led", "lead", "leadership"
]
ACHIEVEMENTS = [
    "discovered", "invented", "created", "achieved", "won", "developed",
    "designed", "built", "successfully", "accomplished"
]
CAREGIVING = [
    "cooking", "cleaning", "caring", "caregiver", "housework",
    "look after", "washing", "helped the children", "taking care"
]


class AnalyzeRequest(BaseModel):
    text: str = Field(min_length=1, max_length=250_000)


class SwapRequest(BaseModel):
    text: str = Field(min_length=1, max_length=250_000)
    choice: str


def count_keywords(text: str, keywords: List[str]) -> Dict[str, int]:
    results = {}
    for word in keywords:
        pattern = r"\b" + re.escape(word) + r"\b"
        count = len(re.findall(pattern, text, flags=re.IGNORECASE))
        if count:
            results[word] = count
    return results


def analyse_text(text: str) -> dict:
    return {
        "occupations": count_keywords(text, OCCUPATIONS),
        "leadership": count_keywords(text, LEADERSHIP),
        "achievements": count_keywords(text, ACHIEVEMENTS),
        "caregiving": count_keywords(text, CAREGIVING),
    }


def explain_results(results: dict) -> List[str]:
    explanations = []
    if results["occupations"]:
        explanations.append(
            "Occupation-related words were detected. Review who is represented "
            "in these occupations and whether the roles are varied."
        )
    if results["leadership"]:
        explanations.append(
            "Leadership-related words were detected. Review who is shown leading "
            "teams or making decisions."
        )
    if results["achievements"]:
        explanations.append(
            "Achievement-related words were detected. Review who is credited "
            "with inventions, discoveries and accomplishments."
        )
    if results["caregiving"]:
        explanations.append(
            "Caregiving-related words were detected. Review how responsibilities "
            "are represented in context."
        )
    if not explanations:
        explanations.append(
            "No keywords from the current detection lists were found. "
            "This does not mean the passage is free from bias."
        )
    return explanations


def suggest_alternative(text: str, choice: str) -> Tuple[str, List[str]]:
    revised_text = text
    changes = []

    if choice == "Explore female representation":
        replacements = {
            r"\bmale scientist\b": "female scientist",
            r"\bmale doctor\b": "female doctor",
            r"\bmale engineer\b": "female engineer",
            r"\bmale pilot\b": "female pilot",
        }
    elif choice == "Explore male representation":
        replacements = {
            r"\bfemale scientist\b": "male scientist",
            r"\bfemale doctor\b": "male doctor",
            r"\bfemale engineer\b": "male engineer",
            r"\bfemale pilot\b": "male pilot",
        }
    else:
        replacements = {
            r"\bchairman\b": "chairperson",
            r"\bbusinessman\b": "businessperson",
        }

    for pattern, replacement in replacements.items():
        revised_text, count = re.subn(
            pattern, replacement, revised_text, flags=re.IGNORECASE
        )
        if count:
            original_phrase = pattern.replace(r"\b", "")
            changes.append(
                f"Replaced '{original_phrase}' with '{replacement}' "
                f"({count} time(s))."
            )

    if not changes:
        changes.append(
            "No predefined changes were found. Manual review is recommended."
        )
    return revised_text, changes


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "EQUAL-TECH API"}


@app.post("/api/analyze")
def analyze(request: AnalyzeRequest):
    results = analyse_text(request.text)
    total = sum(sum(group.values()) for group in results.values())
    return {
        "results": results,
        "explanations": explain_results(results),
        "total_matches": total,
        "word_count": len(request.text.split()),
    }


@app.post("/api/extract-pdf")
async def extract_pdf(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Please upload a PDF file.")
    content = await file.read()
    if len(content) > 15 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="PDF is larger than 15 MB.")
    try:
        reader = PdfReader(BytesIO(content))
        if reader.is_encrypted:
            raise HTTPException(
                status_code=400,
                detail="This PDF is password-protected. Please upload an unlocked PDF."
            )
        pages = []
        for page in reader.pages:
            pages.append(page.extract_text() or "")
        text = "\n\n".join(pages).strip()
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="The PDF could not be read. Please try another PDF."
        )
    if not text:
        raise HTTPException(
            status_code=422,
            detail="No selectable text was found. This may be a scanned PDF; scanned-image OCR is not included."
        )
    return {"text": text, "pages": len(reader.pages), "filename": file.filename}


@app.post("/api/swap")
def swap(request: SwapRequest):
    if request.choice not in {
        "Explore female representation",
        "Explore male representation",
        "Use inclusive language",
    }:
        raise HTTPException(status_code=400, detail="Unknown Swap Lab option.")
    revised, changes = suggest_alternative(request.text, request.choice)
    return {"revised_text": revised, "changes": changes}
