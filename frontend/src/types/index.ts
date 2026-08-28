export interface SummaryMetrics {
  total_at_stake_inr: number;
  total_transactions: number;
  baseline: {
    recovery_rate: number;
    amount_recovered_inr: number;
  };
  full_ai: {
    recovery_rate: number;
    amount_recovered_inr: number;
  };
  uplift: {
    relative_recovery_rate_uplift: number;
    relative_amount_uplift: number;
    additional_revenue_recovered_inr: number;
  };
  classifier_accuracy: number;
}

export interface FailureReasonStat {
  reason: string;
  count: number;
  baseline_rate: number;
  adaptive_rate: number;
  description?: string;
  isUnrecoverable?: boolean;
}

export interface ChannelBreakdown {
  channel: 'WhatsApp' | 'SMS' | 'Email';
  conversions: number;
  share_pct: number;
  cost_per_msg_inr: number;
  amount_recovered_inr: number;
}

export interface NudgeFunnelData {
  routed_to_nudge: number;
  converted: number;
  conversion_rate: number;
  amount_recovered_inr: number;
  campaign_cost_inr: number;
  roi_multiple: number;
  channel_breakdown: ChannelBreakdown[];
}

export type FailureReason =
  | 'Insufficient Funds'
  | 'Bank Server Error'
  | 'Network Issue'
  | 'Expired Card'
  | 'Card Blocked'
  | 'Other';

export interface Transaction {
  transaction_id: string;
  customer_id: string;
  amount_inr: number;
  failure_reason: FailureReason;
  error_code: string;
  status: 'Recovered via AI Retry' | 'Recovered via Nudge' | 'Baseline Recovered' | 'Failed (Unrecovered)';
  recovered: boolean;
  recovery_mechanism: 'Adaptive Retry' | 'WhatsApp Nudge' | 'SMS Nudge' | 'Email Nudge' | 'Fixed Retry' | 'None';
  channel_used?: 'WhatsApp' | 'SMS' | 'Email' | 'None';
  optimal_retry_time?: string;
  retry_attempts: number;
  timestamp: string;
}

export type ActiveTab = 'baseline-vs-ai' | 'by-reason' | 'nudge-funnel' | 'transactions';
