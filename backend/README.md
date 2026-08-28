# Smart Payment Retry & Recovery Agent — Backend API

FastAPI service that computes AI revenue-recovery metrics **live** from the
simulation data (5,000 simulated failed transactions), for the
Razorpay AI Builder Internship 2026 hackathon (Track 3: AI Revenue Recovery).

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/summary` | Top-line stats: baseline vs full AI system, uplift, classifier accuracy |
| GET | `/api/by-reason` | Recovery rate by failure category (baseline vs adaptive AI) |
| GET | `/api/nudge-funnel` | Recovery nudge conversion funnel + channel breakdown |
| GET | `/api/transactions?limit=50` | Paginated transaction-level detail |

Interactive API docs available at `/docs` (Swagger UI) once running.

## Local Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Visit `http://localhost:8000/docs` to test endpoints interactively.

## Deploy (Render — free tier)

1. Push this `backend/` folder to a GitHub repo (or a `backend/` subfolder of your main repo).
2. Go to [render.com](https://render.com) → New → Web Service → connect your repo.
3. Settings:
   - **Root Directory**: `backend` (if part of a monorepo)
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Deploy. Render gives you a live URL like `https://your-app.onrender.com`.
5. Copy that URL and set it as `VITE_API_BASE_URL` in your **frontend's** Vercel environment variables.

## Deploy (Railway — alternative)

1. [railway.app](https://railway.app) → New Project → Deploy from GitHub repo.
2. Railway auto-detects the `Procfile` and Python environment.
3. Set root directory to `backend` if monorepo.
4. Deploy → copy the generated public URL.

## CORS

`main.py` currently allows all origins (`allow_origins=["*"]`) for easy local + hackathon-demo testing.
Before final submission, restrict this to your actual deployed Vercel frontend URL, e.g.:

```python
allow_origins=["https://your-frontend.vercel.app"]
```

## Data

All metrics are computed live (pandas, at startup) from these simulation CSVs in `data/`:
- `failed_transactions.csv` — the base simulated dataset (5,000 failed transactions)
- `baseline_results.csv` — fixed-schedule retry simulation results
- `adaptive_results.csv` — AI-driven adaptive retry-timing results
- `nudge_results.csv` — multi-channel recovery nudge simulation results

This is a hackathon prototype using simulated data — see the project PRD for full methodology.
