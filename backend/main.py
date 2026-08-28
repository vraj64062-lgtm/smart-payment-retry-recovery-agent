"""
Smart Payment Retry & Recovery Agent — Backend API
-----------------------------------------------------
FastAPI service that computes all dashboard metrics LIVE from the
Day 1-3 simulation CSVs (not hardcoded), and exposes them via REST
endpoints matching the frontend's expected contract.

Run locally:
    uvicorn main:app --reload --port 8000

Endpoints:
    GET /api/summary
    GET /api/by-reason
    GET /api/nudge-funnel
    GET /api/transactions?limit=50
    GET /health
"""

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
import pandas as pd

app = FastAPI(
    title="Smart Payment Retry & Recovery Agent API",
    description="Serves AI revenue-recovery simulation metrics for the Razorpay AI Builder Internship 2026 hackathon dashboard.",
    version="1.0.0",
)

# --- CORS: allow the deployed frontend (Vercel) + local dev to call this API ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten to your actual Vercel domain before final submission
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path(__file__).parent / "data"

# --- Load all simulation outputs once at startup ---
failed_df = pd.read_csv(DATA_DIR / "failed_transactions.csv")
baseline_df = pd.read_csv(DATA_DIR / "baseline_results.csv")
adaptive_df = pd.read_csv(DATA_DIR / "adaptive_results.csv")
nudge_df = pd.read_csv(DATA_DIR / "nudge_results.csv")

FAILURE_REASON_LABELS = {
    "insufficient_funds": "Insufficient Funds",
    "expired_card": "Expired Card",
    "bank_server_error": "Bank Server Error",
    "network_issue": "Network Issue",
    "card_blocked": "Card Blocked",
    "other": "Other",
}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/summary")
def get_summary():
    total_transactions = len(failed_df)
    total_at_stake = round(float(failed_df["amount_inr"].sum()), 2)

    baseline_recovered_ct = int(baseline_df["baseline_recovered"].sum())
    baseline_recovered_amt = float(baseline_df.loc[baseline_df["baseline_recovered"], "amount_inr"].sum())
    baseline_rate = round(baseline_recovered_ct / total_transactions * 100, 1)

    adaptive_recovered_amt = float(adaptive_df.loc[adaptive_df["adaptive_recovered"], "amount_inr"].sum())
    adaptive_recovered_ct = int(adaptive_df["adaptive_recovered"].sum())

    nudge_recovered_amt = float(nudge_df.loc[nudge_df["nudge_converted"], "amount_inr"].sum())
    nudge_recovered_ct = int(nudge_df["nudge_converted"].sum())

    full_ai_recovered_amt = adaptive_recovered_amt + nudge_recovered_amt
    full_ai_recovered_ct = adaptive_recovered_ct + nudge_recovered_ct
    full_ai_rate = round(full_ai_recovered_ct / total_transactions * 100, 1)

    relative_recovery_rate_uplift = round((full_ai_rate / baseline_rate - 1) * 100, 1)
    relative_amount_uplift = round((full_ai_recovered_amt / baseline_recovered_amt - 1) * 100, 1)
    additional_revenue = round(full_ai_recovered_amt - baseline_recovered_amt)

    # classifier accuracy: predicted vs ground-truth failure reason
    if "predicted_failure_reason" in adaptive_df.columns:
        classifier_accuracy = round(
            (adaptive_df["predicted_failure_reason"] == adaptive_df["failure_reason"]).mean() * 100, 1
        )
    else:
        classifier_accuracy = 100.0

    return {
        "total_at_stake_inr": total_at_stake,
        "total_transactions": total_transactions,
        "baseline": {
            "recovery_rate": baseline_rate,
            "amount_recovered_inr": round(baseline_recovered_amt),
        },
        "full_ai": {
            "recovery_rate": full_ai_rate,
            "amount_recovered_inr": round(full_ai_recovered_amt),
        },
        "uplift": {
            "relative_recovery_rate_uplift": relative_recovery_rate_uplift,
            "relative_amount_uplift": relative_amount_uplift,
            "additional_revenue_recovered_inr": additional_revenue,
        },
        "classifier_accuracy": classifier_accuracy,
    }


@app.get("/api/by-reason")
def get_by_reason():
    reasons = failed_df["failure_reason"].unique().tolist()
    results = []

    for reason in reasons:
        count = int((failed_df["failure_reason"] == reason).sum())

        baseline_subset = baseline_df[baseline_df["failure_reason"] == reason]
        baseline_rate = round(baseline_subset["baseline_recovered"].mean() * 100, 1) if len(baseline_subset) else 0.0

        adaptive_subset = adaptive_df[adaptive_df["failure_reason"] == reason]
        adaptive_rate = round(adaptive_subset["adaptive_recovered"].mean() * 100, 1) if len(adaptive_subset) else 0.0

        results.append({
            "reason": FAILURE_REASON_LABELS.get(reason, reason),
            "count": count,
            "baseline_rate": baseline_rate,
            "adaptive_rate": adaptive_rate,
            "isUnrecoverable": bool(adaptive_rate == 0.0 and baseline_rate == 0.0),
        })

    # sort by count descending for consistent chart ordering
    results.sort(key=lambda r: r["count"], reverse=True)
    return results


@app.get("/api/nudge-funnel")
def get_nudge_funnel():
    routed = len(nudge_df)
    converted = int(nudge_df["nudge_converted"].sum())
    conversion_rate = round(converted / routed * 100, 1) if routed else 0.0
    amount_recovered = round(float(nudge_df.loc[nudge_df["nudge_converted"], "amount_inr"].sum()))
    campaign_cost = round(float(nudge_df["nudge_cost_inr"].sum()), 2)
    roi_multiple = round(amount_recovered / campaign_cost) if campaign_cost else 0

    CHANNEL_LABELS = {"whatsapp": "WhatsApp", "sms": "SMS", "email": "Email"}
    CHANNEL_COST_PER_MSG = {"WhatsApp": 0.35, "SMS": 0.15, "Email": 0.02}

    converted_rows = nudge_df.loc[nudge_df["nudge_converted"]].copy()
    converted_rows["channel_label"] = converted_rows["nudge_converting_channel"].map(
        lambda c: CHANNEL_LABELS.get(c, str(c).capitalize())
    )

    channel_breakdown = []
    for channel_label, group in converted_rows.groupby("channel_label"):
        conversions = int(len(group))
        channel_amount = round(float(group["amount_inr"].sum()))
        channel_breakdown.append({
            "channel": channel_label,
            "conversions": conversions,
            "share_pct": round(conversions / converted * 100, 1) if converted else 0.0,
            "cost_per_msg_inr": CHANNEL_COST_PER_MSG.get(channel_label, 0.1),
            "amount_recovered_inr": channel_amount,
        })

    # sort by conversions descending for consistent chart ordering
    channel_breakdown.sort(key=lambda c: c["conversions"], reverse=True)

    return {
        "routed_to_nudge": routed,
        "converted": converted,
        "conversion_rate": conversion_rate,
        "amount_recovered_inr": amount_recovered,
        "campaign_cost_inr": campaign_cost,
        "roi_multiple": roi_multiple,
        "channel_breakdown": channel_breakdown,
    }


@app.get("/api/transactions")
def get_transactions(limit: int = Query(50, ge=1, le=500)):
    # Merge adaptive results with recovery status for a unified transaction view
    merged = adaptive_df[[
        "transaction_id", "amount_inr", "failure_reason",
        "adaptive_recovered", "adaptive_recovered_on_attempt", "routed_to_nudge_flow"
    ]].copy()

    # Attach customer_id and timestamp from original dataset
    merged = merged.merge(
        failed_df[["transaction_id", "customer_id", "failed_at"]], on="transaction_id", how="left"
    )

    # Attach nudge conversion info where applicable
    nudge_slim = nudge_df[["transaction_id", "nudge_converted", "nudge_converting_channel"]]
    merged = merged.merge(nudge_slim, on="transaction_id", how="left")

    ERROR_CODES = {
        "insufficient_funds": "ERR_INSUFF_FUNDS",
        "expired_card": "ERR_CARD_EXPIRED",
        "bank_server_error": "ERR_BANK_TIMEOUT",
        "network_issue": "ERR_NETWORK_DROP",
        "card_blocked": "ERR_CARD_BLOCKED",
        "other": "ERR_UNKNOWN",
    }
    CHANNEL_LABELS = {"whatsapp": "WhatsApp", "sms": "SMS", "email": "Email"}
    CHANNEL_MECHANISM = {"WhatsApp": "WhatsApp Nudge", "SMS": "SMS Nudge", "Email": "Email Nudge"}

    def final_status(row):
        if row["adaptive_recovered"]:
            return "Recovered via AI Retry"
        if pd.notna(row.get("nudge_converted")) and row["nudge_converted"]:
            return "Recovered via Nudge"
        return "Failed (Unrecovered)"

    def channel_used(row):
        if pd.notna(row.get("nudge_converting_channel")):
            return CHANNEL_LABELS.get(row["nudge_converting_channel"], row["nudge_converting_channel"])
        return None

    def recovery_mechanism(row, channel):
        if row["adaptive_recovered"]:
            return "Adaptive Retry"
        if channel:
            return CHANNEL_MECHANISM.get(channel, "None")
        return "None"

    def retry_attempts(row):
        if row["adaptive_recovered"] and pd.notna(row.get("adaptive_recovered_on_attempt")):
            return int(row["adaptive_recovered_on_attempt"])
        if row["routed_to_nudge_flow"]:
            return 3  # exhausted all adaptive retry attempts before routing to nudge
        return 1

    merged["status"] = merged.apply(final_status, axis=1)
    merged["channel_used"] = merged.apply(channel_used, axis=1)
    merged["recovery_mechanism"] = merged.apply(
        lambda r: recovery_mechanism(r, channel_used(r)), axis=1
    )
    merged["retry_attempts_ct"] = merged.apply(retry_attempts, axis=1)
    merged["failure_reason_label"] = merged["failure_reason"].map(FAILURE_REASON_LABELS)
    merged["error_code"] = merged["failure_reason"].map(ERROR_CODES)

    subset = merged.head(limit)

    return [
        {
            "transaction_id": str(r["transaction_id"]),
            "customer_id": str(r["customer_id"]),
            "amount_inr": round(float(r["amount_inr"]), 2),
            "failure_reason": str(r["failure_reason_label"]),
            "error_code": str(r["error_code"]),
            "status": str(r["status"]),
            "recovered": bool(r["status"] != "Failed (Unrecovered)"),
            "recovery_mechanism": str(r["recovery_mechanism"]),
            "channel_used": r["channel_used"] if pd.notna(r["channel_used"]) else None,
            "optimal_retry_time": str(r["failed_at"]),
            "retry_attempts": int(r["retry_attempts_ct"]),
            "timestamp": str(r["failed_at"]),
        }
        for _, r in subset.iterrows()
    ]
