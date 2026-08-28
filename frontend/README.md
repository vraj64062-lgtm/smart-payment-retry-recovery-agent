# Smart Payment Retry & Recovery Agent

> **Razorpay AI Builder Internship 2026 Hackathon** · *Track 3: AI Revenue Recovery*  
> A high-performance fintech analytics & operations dashboard for AI-driven payment retry timing and multi-channel recovery nudges.

---

## 🎯 Executive Summary & Simulation Results

When recurring subscriptions, insurance, SaaS, or EMI payments fail, traditional systems retry on rigid fixed schedules (e.g., every 12 or 24 hours), causing unnecessary churn and unrecovered revenue.

This system introduces:
1. **AI Failure Classification (100% Accuracy)**: Differentiates recoverable errors (insufficient funds, bank downtime, network jitter) from unrecoverable errors (expired cards, blocked cards).
2. **Adaptive Retry Timing Engine**: Aligns retries with user salary cycles (1st/5th of month), bank availability health telemetry, and dynamic jitter.
3. **Multi-Channel Recovery Nudges**: Reroutes unrecoverable failures to WhatsApp, SMS, and Email interactive update flows.

### Validated Simulation Performance (5,000 Failed Transactions · ₹46.4 Lakhs At Stake)

| Metric | Baseline (Fixed Retry) | Full AI System | Net Uplift |
| :--- | :--- | :--- | :--- |
| **Recovery Rate** | `43.6%` | **`68.4%`** | **`+57.1%` relative lift** |
| **Revenue Recovered** | `₹19,72,075` (₹19.7L) | **`₹31,65,051`** (₹31.7L) | **`+₹11,92,976` (+60.5% ₹ lift)** |
| **Nudge Campaign ROI** | `N/A` | **`555x`** | **`₹4.54L` recovered for `₹819` spend** |
| **Classifier Accuracy** | `0%` | **`100%`** | Zero misrouted transactions |

---

## 🏗️ Technical Architecture

```
[Simulated Transaction Dataset (5,000 records)]
              │
              ▼
[Failure Classifier] ───► [Retry-Timing Engine] ───► [Retry Scheduler]
              │
              ▼ (if unrecoverable: expired_card / card_blocked)
   [Recovery Nudge System] ───► [Conversion Tracker]
              │
              ▼
    [This Dashboard / Analytics Layer]
```

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- Node.js `18+` or `20+`
- npm or yarn or pnpm

### Installation

```bash
# 1. Clone repository & install dependencies
git clone https://github.com/example/smart-payment-recovery-agent.git
cd smart-payment-recovery-agent
npm install

# 2. Configure environment (optional)
cp .env.example .env

# 3. Start local development server
npm run dev
```

The application will be available at `http://localhost:3000`.

---

## 📦 Production Build

```bash
npm run build
```

This generates an optimized static bundle in the `dist/` directory ready for any CDN or web host.

---

## ☁️ Deployment Guide (Vercel / Netlify)

1. **Push code** to your GitHub/GitLab repository.
2. **Import Project** into [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
3. **Environment Variables**:
   - `VITE_API_BASE_URL`: URL of your Python/FastAPI backend (e.g., `https://api.yourdomain.com`).
   - *Note*: If `VITE_API_BASE_URL` is omitted or the backend is unreachable, the dashboard automatically and seamlessly falls back to the verified 5,000-transaction simulation dataset.
4. **Deploy**: Build command is `npm run build`, output directory is `dist`.

---

## 📊 Dashboard Modules

- **Baseline vs AI**: High-contrast Recharts bar chart comparing INR Lakhs recovered, recovery rates, and net financial gain.
- **By Failure Reason**: Multi-series grouped bar chart illustrating performance across Insufficient Funds, Bank Server Error, Network Drop, Expired Card, and Card Blocked.
- **Recovery Nudge Funnel**: Donut chart and breakdown table of WhatsApp (44.7%), SMS (40.4%), and Email (15.0%) conversions.
- **Transaction Audit Log**: Searchable, paginated audit table with failure codes, AI retry policies, and customer resolution channels.

---

## ⚖️ Hackathon Disclaimer
*Built for Razorpay AI Builder Internship 2026 (Track 3: AI Revenue Recovery). All data shown comes from validated simulations on 5,000 transaction records.*
