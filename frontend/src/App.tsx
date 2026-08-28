import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { StatCard } from './components/StatCard';
import { TabNav } from './components/TabNav';
import { BaselineVsAiChart } from './components/BaselineVsAiChart';
import { ByReasonChart } from './components/ByReasonChart';
import { NudgeFunnelChart } from './components/NudgeFunnelChart';
import { TransactionsTable } from './components/TransactionsTable';
import { ArchitectureModal } from './components/ArchitectureModal';
import {
  fetchSummary,
  fetchByReason,
  fetchNudgeFunnel,
  fetchTransactions,
} from './lib/api';
import {
  SummaryMetrics,
  FailureReasonStat,
  NudgeFunnelData,
  Transaction,
  ActiveTab,
} from './types';
import {
  MOCK_SUMMARY,
  MOCK_BY_REASON,
  MOCK_NUDGE_FUNNEL,
  MOCK_TRANSACTIONS,
} from './lib/mockData';
import { formatINR, formatINRLakhs, formatPercent } from './lib/formatters';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('baseline-vs-ai');
  const [summary, setSummary] = useState<SummaryMetrics>(MOCK_SUMMARY);
  const [byReason, setByReason] = useState<FailureReasonStat[]>(MOCK_BY_REASON);
  const [nudgeFunnel, setNudgeFunnel] = useState<NudgeFunnelData>(MOCK_NUDGE_FUNNEL);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [isMockFallback, setIsMockFallback] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isArchitectureOpen, setIsArchitectureOpen] = useState<boolean>(false);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [sumRes, reasonRes, nudgeRes, txnRes] = await Promise.all([
        fetchSummary(),
        fetchByReason(),
        fetchNudgeFunnel(),
        fetchTransactions(50),
      ]);

      setSummary(sumRes.data);
      setByReason(reasonRes.data);
      setNudgeFunnel(nudgeRes.data);
      setTransactions(txnRes.data);

      setIsMockFallback(
        sumRes.isMockFallback ||
        reasonRes.isMockFallback ||
        nudgeRes.isMockFallback ||
        txnRes.isMockFallback
      );
    } catch {
      // Graceful fallback to verified simulation constants
      setSummary(MOCK_SUMMARY);
      setByReason(MOCK_BY_REASON);
      setNudgeFunnel(MOCK_NUDGE_FUNNEL);
      setTransactions(MOCK_TRANSACTIONS);
      setIsMockFallback(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="min-h-screen bg-[#0A0D12] text-[#E5E9F0] flex flex-col font-sans selection:bg-[#5B94FF]/30 selection:text-white">
      {/* Top Navigation Bar */}
      <Header
        isMockFallback={isMockFallback}
        onRefresh={loadData}
        isLoading={isLoading}
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top Stat Cards Row (4 Mandated Cards) */}
        <section
          id="stat-cards-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Card 1: Recovery Rate */}
          <StatCard
            id="stat-recovery-rate"
            title="Recovery Rate"
            value={`${summary.full_ai.recovery_rate}%`}
            subtitle={`vs ${summary.baseline.recovery_rate}% baseline`}
            badge={{
              text: `+${summary.uplift.relative_recovery_rate_uplift}%`,
              type: 'positive',
            }}
            iconType="trending"
          />

          {/* Card 2: Revenue Uplift */}
          <StatCard
            id="stat-revenue-uplift"
            title="Revenue Uplift"
            value={formatPercent(summary.uplift.relative_amount_uplift, true)}
            subtitle={`+${formatINRLakhs(summary.uplift.additional_revenue_recovered_inr, 1)} recovered`}
            badge={{
              text: formatINRLakhs(summary.full_ai.amount_recovered_inr, 1),
              type: 'accent',
            }}
            iconType="check"
          />

          {/* Card 3: Classifier Accuracy */}
          <StatCard
            id="stat-classifier-accuracy"
            title="Classifier Accuracy"
            value={`${summary.classifier_accuracy}%`}
            subtitle="failure-reason detection"
            badge={{
              text: 'Zero Drift',
              type: 'positive',
            }}
            iconType="shield"
          />

          {/* Card 4: Nudge ROI */}
          <StatCard
            id="stat-nudge-roi"
            title="Nudge ROI"
            value={`${nudgeFunnel.roi_multiple}x`}
            subtitle={`${formatINR(nudgeFunnel.amount_recovered_inr)} for ${formatINR(nudgeFunnel.campaign_cost_inr)} spent`}
            badge={{
              text: `${nudgeFunnel.converted} saved`,
              type: 'warning',
            }}
            iconType="zap"
          />
        </section>

        {/* Tab Controls Navigation */}
        <section id="dashboard-tabs" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="text-xs font-mono text-[#8A93A3] self-end sm:self-center">
              Dataset: <span className="text-white">5,000 transactions</span> · Total At Stake: <span className="text-[#3ECF8E] font-semibold">{formatINRLakhs(summary.total_at_stake_inr, 1)}</span>
            </div>
          </div>

          {/* Active Tab View Rendering */}
          <div id="tab-content-area" className="transition-opacity duration-200">
            {activeTab === 'baseline-vs-ai' && (
              <BaselineVsAiChart data={summary} />
            )}

            {activeTab === 'by-reason' && (
              <ByReasonChart data={byReason} />
            )}

            {activeTab === 'nudge-funnel' && (
              <NudgeFunnelChart data={nudgeFunnel} />
            )}

            {activeTab === 'transactions' && (
              <TransactionsTable transactions={transactions} />
            )}
          </div>
        </section>

        {/* Quick Audit Footnote & Summary Bar if not on transactions tab */}
        {activeTab !== 'transactions' && (
          <section className="bg-[#12181F] border border-[#232B36] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 text-[#8A93A3]">
              <span className="w-2 h-2 rounded-full bg-[#3ECF8E]" />
              <span>
                Want to inspect individual transaction telemetry & AI retry policies?
              </span>
            </div>
            <button
              onClick={() => setActiveTab('transactions')}
              className="text-[#5B94FF] hover:text-white font-medium font-mono flex items-center gap-1 cursor-pointer transition-colors"
            >
              Open Transaction Audit Log →
            </button>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#232B36] py-5 px-4 sm:px-6 lg:px-8 mt-12 bg-[#0A0D12]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8A93A3]">
          <p>
            Built for <span className="text-white font-medium">Razorpay AI Builder Internship 2026</span> · Track 3: AI Revenue Recovery
          </p>
          <p className="font-mono text-[11px]">
            Simulated data for hackathon demonstration (5,000 txns · ₹46.4L)
          </p>
        </div>
      </footer>

      {/* AI Pipeline Architecture Modal */}
      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />
    </div>
  );
}
