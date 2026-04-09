#!/usr/bin/env bash
set -e

# Install Python deps
pip install -r backend/requirements.txt

# Build React frontend
cd frontend
npm install
npm run build
cd ..

echo "Build complete — frontend/dist ready for FastAPI to serve"
