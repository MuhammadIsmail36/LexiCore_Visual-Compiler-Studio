# LexiCore Visual Compiler Studio

A web-based IDE for **MiniLang**, a small teaching language. It shows every phase of compilation visually: write a program, click **Compile**, and see its tokens, parse tree, AST, symbol table, three-address code and optimisations. Then run it or step through it in the debugger.

**Live demo:** https://lexi-core-visual-compiler-studio.vercel.app/

**Backend API:** https://lexicore-backend-al36.onrender.com/api/health

> The backend runs on Render's free plan. It sleeps after about 15 minutes without visitors, so the first request after that can take up to a minute. If the status bar says **Backend offline**, wait a moment and reload.

---

## Features

- **Code editor:** Monaco (the editor behind VS Code) with MiniLang syntax highlighting, tabs, a file explorer, a command palette and light/dark themes.
- **Compiler pipeline**, with every phase shown in its own view:
  | Phase | What you see |
  |---|---|
  | Lexical analysis | **Tokens** table (kind, lexeme, value, line) |
  | Syntax analysis | Concrete **Parse Tree** and abstract syntax tree (**AST**) |
  | Semantic analysis | **Symbols** table with scopes and types |
  | Intermediate code | **TAC / IR**: three-address code |
  | Optimisation | **Optimize**: TAC before and after, with statistics |
- **Run:** executes the compiled program and shows its output. Supports `INPUT` values.
- **Debugger:** breakpoints, Step Into, Step Over, Continue and Stop, showing the current instruction, call depth and step count. Runtime variable values appear in the **Symbols** view.
- **Diagnostics:** compiler errors with line and column numbers in the **Problems** panel.
- **11 sample programs**, from a minimal program to recursion, arrays, loops and booleans.

## MiniLang at a glance

```text
START
INT i = 0;
WHILE i < 3
    IF i == 1
        PRINT "one";
    ELSE
        PRINT i;
    ENDIF
    i = i + 1;
ENDWHILE
STOP
```

- **Types:** `INT`, `FLOAT`, `STRING`, `BOOL`
- **Keywords:** `START` `STOP` `IF` `ELSE` `ENDIF` `WHILE` `ENDWHILE` `FUNCTION` `ENDFUNCTION` `RETURN` `PRINT` `INPUT` `AND` `OR` `NOT` `TRUE` `FALSE`

## How it works

```text
Browser (Vercel)                              Server (Render)
React + TypeScript IDE  ── HTTPS / JSON ──▶  FastAPI  ──▶  MiniLang compiler
       ▲                                         │        (lexer → parser → semantic
       └──────── tokens, trees, TAC, output ─────┘         → TAC → optimiser →
                                                            interpreter / debugger)
```

The frontend sends your source code to the backend. The backend compiles it and sends back the result of every phase as JSON, and the IDE draws it.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Monaco Editor |
| Backend | Python 3.12, FastAPI, Uvicorn |
| Testing | Vitest + Testing Library (frontend), pytest (backend) |
| Hosting | Vercel (frontend), Render (backend) |

## Project structure

```text
├── src/                 React IDE
│   ├── api/             API client and backend URL config
│   ├── components/      Editor, panels, tree views, toolbar, status bar
│   ├── data/samples.ts  Built-in MiniLang sample programs
│   └── state/           App state (compile, run, debug)
├── lexicore/
│   ├── api.py           FastAPI routes
│   └── compiler.py      Lexer, parser, semantic analyser, TAC, optimiser, interpreter
├── tests/               Backend tests
├── render.yaml          Render deployment config
├── requirements.txt     Backend dependencies
└── package.json         Frontend dependencies and scripts
```

## Run locally

You need **Python 3.10+** and **Node.js 20.19+**. Run every command from the project folder.

**1. Install (once)**

```powershell
python -m pip install -e ".[dev]"
npm install
```

**2. Start the backend (terminal 1)**

```powershell
python -m uvicorn lexicore.api:app --port 8000
```

Health check: http://127.0.0.1:8000/api/health should return `{"ready": true, ...}`

**3. Start the frontend (terminal 2)**

```powershell
npm run dev
```

Open **http://localhost:5173/**. The status bar should show **Backend ready**.

When `VITE_API_URL` is not set, the frontend uses `http://127.0.0.1:8000` while running locally (see `.env.example`).

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Frontend dev server (port 5173) |
| `npm run build` | Type check and production build |
| `npm run preview` | Preview the production build |
| `npm test` | Frontend tests (Vitest, 25 tests) |
| `python -m pytest -q` | Backend tests (pytest, 9 tests) |
| `python -m uvicorn lexicore.api:app --port 8000` | Backend server (port 8000) |

## API endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Backend status and version |
| POST | `/api/compiler/lex` | Tokens |
| POST | `/api/compiler/parse` | Parse tree and AST |
| POST | `/api/compiler/semantic` | Symbol table |
| POST | `/api/compiler/compile` | All phases |
| POST | `/api/compiler/optimize` | TAC before and after optimisation |
| POST | `/api/compiler/run` | Compile and execute |
| POST | `/api/debug/sessions` | Start a debug session |
| POST | `/api/debug/sessions/{id}/step` | Step Into / Over / Out |
| POST | `/api/debug/sessions/{id}/continue` | Continue to the next breakpoint |
| POST / DELETE | `/api/debug/sessions/{id}/breakpoints` | Add or remove a breakpoint |
| GET / DELETE | `/api/debug/sessions/{id}` | Get or end a session |

## Deployment

**Backend on Render**: `render.yaml` defines the web service.

| Setting | Value |
|---|---|
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn lexicore.api:app --host 0.0.0.0 --port $PORT` |
| Health check path | `/api/health` |
| `PYTHON_VERSION` | `3.12.8` |
| `CORS_ORIGINS` | `https://lexi-core-visual-compiler-studio.vercel.app` |

**Frontend on Vercel**: set this environment variable for Production (and Preview), then redeploy:

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://lexicore-backend-al36.onrender.com` |

Vite writes this value into the JavaScript at build time, so changing it always needs a new deployment.

**CORS:** the backend only accepts browser requests from the origins listed in `CORS_ORIGINS` (comma-separated). The default is the Vercel production URL plus the local dev and preview ports.

## Team

| Member | Contribution |
|---|---|
| **Muhammad Ismail** | Project idea; backend and user interface (with Shehriyar Ali) |
| **Shehriyar Ali** | Backend and user interface (with Muhammad Ismail) |
| **Haris Zafar** | Testing |
