"""Portfolio API — FastAPI backend serving API + React SPA."""

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from data import PROFILE, PROJECTS, SKILLS, EXPERIENCE
import os

app = FastAPI(title="Saravanan Portfolio API", version="1.0.0")


# ── API Routes ──────────────────────────────────────────────────

@app.get("/api/profile")
def get_profile():
    return PROFILE


@app.get("/api/projects")
def get_projects():
    return PROJECTS


@app.get("/api/projects/{project_id}")
def get_project(project_id: str):
    for p in PROJECTS:
        if p["id"] == project_id:
            return p
    raise HTTPException(404, "Project not found")


@app.get("/api/skills")
def get_skills():
    return SKILLS


@app.get("/api/experience")
def get_experience():
    return EXPERIENCE


# ── Serve React build (single-port deployment) ──────────────────

FRONTEND_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "frontend", "dist")

if os.path.isdir(FRONTEND_DIR):
    # Mount the assets directory for JS/CSS bundles
    assets_dir = os.path.join(FRONTEND_DIR, "assets")
    if os.path.isdir(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    # Catch-all: serve static files or fallback to index.html for SPA routing
    @app.get("/{full_path:path}")
    def serve_spa(full_path: str):
        # Try to serve the exact file (favicon.ico, robots.txt, etc.)
        file_path = os.path.join(FRONTEND_DIR, full_path)
        if full_path and os.path.isfile(file_path):
            return FileResponse(file_path)
        # Fallback to index.html for client-side routing
        return FileResponse(os.path.join(FRONTEND_DIR, "index.html"))
