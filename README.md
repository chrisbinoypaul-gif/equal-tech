# EQUAL-TECH — The Opportunity Mirror

A complete replacement project for the previous Streamlit prototype.

## What's included
- React + Vite frontend
- GSAP entrance, page, scroll, hover and interaction animations
- FastAPI Python backend
- Text-passage analysis
- Selectable-text PDF extraction
- Swap Lab
- Mission and Guidelines pages
- Responsive dark charcoal / red design

## Requirements
- Node.js 20 or newer
- Python 3.10 or newer

## Run locally (Windows / VS Code)

### 1. Start the Python backend
Open a terminal in the `backend` folder:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
py -m uvicorn main:app --reload --port 8000
```

If PowerShell blocks activation, use Command Prompt and run:
```bat
.venv\Scripts\activate.bat
```

Keep this terminal running.

### 2. Start the React website
Open a SECOND terminal in the `frontend` folder:

```powershell
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

Keep both terminals running while using the website.

## Important PDF limitation
The app extracts selectable text from PDFs. Scanned PDFs that contain only page images need OCR and are not supported in this version. The interface tells the user if no selectable text is found.

## Public HTTPS deployment
This project is no longer a Streamlit app, so do not deploy it using the old Streamlit instructions.

A straightforward deployment:
1. Push this complete project to a GitHub repository.
2. Deploy `backend` as a Python web service on Render:
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Add environment variable `FRONTEND_ORIGIN` with your deployed frontend URL.
3. Deploy `frontend` on Vercel:
   - Root Directory: `frontend`
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Add environment variable `VITE_API_URL` with the Render backend URL, ending in no slash.
4. Redeploy the frontend after setting `VITE_API_URL`.

Vercel and Render provide HTTPS URLs. Configure `FRONTEND_ORIGIN` to the exact Vercel origin (for example `https://your-project.vercel.app`).

## Analysis limitation
The analyser counts words and phrases from detection lists. It does not identify the gender of a person mentioned, understand the full context, or prove that a passage is biased. Treat the results as prompts for human review, not a verdict.
