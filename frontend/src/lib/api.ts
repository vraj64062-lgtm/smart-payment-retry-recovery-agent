import { SummaryMetrics, FailureReasonStat, NudgeFunnelData, Transaction } from '../types';
import { MOCK_SUMMARY, MOCK_BY_REASON, MOCK_NUDGE_FUNNEL, MOCK_TRANSACTIONS } from './mockData';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:8000';

export interface ApiResponse<T> {
  data: T;
  isMockFallback: boolean;
  error?: string;
}

export async function fetchSummary(): Promise<ApiResponse<SummaryMetrics>> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${API_BASE_URL}/api/summary`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return { data: json, isMockFallback: false };
  } catch (err: unknown) {
    return {
      data: MOCK_SUMMARY,
      isMockFallback: true,
      error: err instanceof Error ? err.message : 'API unreachable',
    };
  }
}

export async function fetchByReason(): Promise<ApiResponse<FailureReasonStat[]>> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${API_BASE_URL}/api/by-reason`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return { data: json, isMockFallback: false };
  } catch (err: unknown) {
    return {
      data: MOCK_BY_REASON,
      isMockFallback: true,
      error: err instanceof Error ? err.message : 'API unreachable',
    };
  }
}

export async function fetchNudgeFunnel(): Promise<ApiResponse<NudgeFunnelData>> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${API_BASE_URL}/api/nudge-funnel`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return { data: json, isMockFallback: false };
  } catch (err: unknown) {
    return {
      data: MOCK_NUDGE_FUNNEL,
      isMockFallback: true,
      error: err instanceof Error ? err.message : 'API unreachable',
    };
  }
}

export async function fetchTransactions(limit: number = 50): Promise<ApiResponse<Transaction[]>> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${API_BASE_URL}/api/transactions?limit=${limit}`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return { data: json, isMockFallback: false };
  } catch (err: unknown) {
    return {
      data: MOCK_TRANSACTIONS,
      isMockFallback: true,
      error: err instanceof Error ? err.message : 'API unreachable',
    };
  }
}

export { API_BASE_URL };
