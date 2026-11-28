# LexiCore-Visual-Compiler-Studio

# Quick start

Run every command from this folder (`LexiCore_Visual-Compiler-Studio`). The Python package lives in `lexicore/` and is installed in editable mode.

## 1. Install (once)

```powershell
python -m pip install -e ".[dev]"
npm install
```

## 2. Start the backend (terminal 1)

```powershell
python -m uvicorn lexicore.api:app --port 8000
```

Health check: http://127.0.0.1:8000/api/health → `{"ready": true, ...}`

## 3. Start the frontend (terminal 2)

```powershell
npm run dev
```

Open **http://localhost:5173/**. The status bar should show **Backend ready**.

## Commands available from this folder

| Command | Purpose |
|---|---|
| `npm run dev` | Frontend dev server (port 5173) |
| `npm run build` | Type check + production build |
| `npm run preview` | Preview production build |
| `npm test` | Frontend Vitest suite (21 tests) |
| `python -m pytest -q` | Backend FastAPI/compiler suite (9 tests) |
| `python -m uvicorn lexicore.api:app --port 8000` | Backend server (port 8000) |

## Layout

- `src/` — React + Vite + TypeScript IDE (Monaco bundled locally)
- `lexicore/` — FastAPI app + MiniLang lexer/parser/analyzer/TAC/optimizer/interpreter/debugger
- `tests/` — backend tests
- `pyproject.toml` — Python package metadata and dependencies

## Deployment

- **Backend (Render):** `render.yaml` defines the web service. Start command: `uvicorn lexicore.api:app --host 0.0.0.0 --port $PORT`, health check `/api/health`, Python version from `.python-version` / `PYTHON_VERSION`.
- **Frontend (Vercel):** set `VITE_API_URL` to the Render URL (e.g. `https://<service>.onrender.com`, no trailing slash) and redeploy. Vite bakes the value in at build time.
- **CORS:** the backend allows only the origins in `CORS_ORIGINS` (comma-separated). The default is the Vercel production URL plus the local dev/preview ports.

Locally, if `VITE_API_URL` is unset, the frontend uses `http://127.0.0.1:8000` (see `.env.example`).
