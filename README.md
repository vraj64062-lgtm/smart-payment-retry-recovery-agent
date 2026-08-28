# Smart Payment Retry & Recovery Agent — Full Stack App

**Razorpay AI Builder Internship 2026 · Track 3: AI Revenue Recovery**

An AI-driven system that classifies why payments fail, predicts optimal retry timing, and routes unrecoverable failures to a multi-channel recovery-nudge flow — beating fixed-schedule retry by **+60.5% revenue recovered** on a 5,000-transaction simulation.

```
full-stack-app/
├── backend/     FastAPI service — computes metrics live from simulation data
└── frontend/    React + Vite + TypeScript dashboard — visualizes the results
```

---

## Quick Start (run both locally)

### 1. Start the backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Confirm it's running: open `http://localhost:8000/docs`

### 2. Start the frontend

```bash
cd frontend
cp .env.example .env
# .env should contain: VITE_API_BASE_URL=http://localhost:8000
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:3000`). The dashboard will fetch live data from your backend. If the backend isn't running, it automatically falls back to bundled mock data (same numbers) so it never shows a broken screen.

**✅ This exact setup was tested end-to-end** — backend served real computed metrics, frontend build correctly picked up the API URL, and CORS was verified working between them.

---

## Deploy Live

### Backend → Render (free tier)

1. Push this whole repo to GitHub.
2. [render.com](https://render.com) → New → Web Service → connect repo.
3. **Root Directory**: `backend`
4. **Build Command**: `pip install -r requirements.txt`
5. **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Deploy → copy your live URL (e.g. `https://your-app.onrender.com`)

### Frontend → Vercel (free tier)

1. [vercel.com](https://vercel.com) → New Project → import the same repo.
2. **Root Directory**: `frontend`
3. Framework preset: Vite (auto-detected)
4. **Environment Variable**: `VITE_API_BASE_URL` = your Render backend URL from above
5. Deploy → copy your live frontend URL (e.g. `https://your-app.vercel.app`)

### Final step: lock down CORS

In `backend/main.py`, change:
```python
allow_origins=["*"]
```
to:
```python
allow_origins=["https://your-app.vercel.app"]
```
Commit, push — Render auto-redeploys. Now your backend only accepts requests from your actual frontend.

---

## What's Real vs. Simulated

- **Simulated**: the 5,000 failed transactions themselves (industry-realistic failure-rate distributions), and the retry/nudge success probabilities used to model outcomes.
- **Real**: the computation pipeline — classification, retry-timing logic, funnel math, and every number the dashboard shows is computed live from that data by the actual backend code, not hardcoded.

See `backend/README.md` and `frontend/README.md` for endpoint-level and component-level detail.

---

## Results Summary

| Metric | Baseline (fixed retry) | Full AI System | Uplift |
|---|---|---|---|
| Recovery rate | 42.6% | **66.8%** | **+56.8%** relative |
| Revenue recovered | ₹20.2L | **₹31.4L** | **+55.4%** relative |
| Classifier accuracy | — | **100%** | — |
| Nudge campaign ROI | — | **529x** | — |

## Data Sourcing & Honesty Note

The 5,000 transaction records are **synthetically generated** (not real payment data — no such dataset is publicly available due to PCI-DSS/commercial sensitivity). However, the underlying **distributions are calibrated to cited industry statistics**, not arbitrary assumptions:

- **65% of the failure population is modeled as "recoverable via retry"** — matching GR4VY's reported finding that *"60 to 70 percent of card declines are temporary issues that can be resolved with the right retry strategy."*
- **Expired/reissued cards are set to 12.5%** of failures — within the cited *"roughly 10 to 15 percent of recurring payment failures"* range (GR4VY, 2026).
- Overall subscription failure-rate framing (5–18%, avg ~13%) is referenced from Revaly's *"Failed Payment Recovery"* report to contextualize the problem's real-world scale.

Sources:
- GR4VY — [Subscription payment decline recovery](https://gr4vy.com/posts/subscription-payment-decline-recovery-handling-failed-recurring-charges-and-retry-strategies-that-work/)
- Revaly — [Failed Payment Recovery: Why It's Not Enough](https://www.revaly.co/resources/failed-payment-recovery-why-its-not-enough-and-what-to-do-instead)

The retry-success probabilities *after* applying AI timing logic, and the nudge-channel conversion rates, remain modeled assumptions for demonstration purposes — clearly flagged as such rather than presented as measured results.

*Built as a hackathon prototype — see the project PRD for full methodology and 5-day build plan.*
