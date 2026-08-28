import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { SummaryMetrics } from '../types';
import { formatINR, formatINRLakhs, formatPercent } from '../lib/formatters';
import { ArrowUpRight, CheckCircle, Clock } from 'lucide-react';

interface BaselineVsAiChartProps {
  data: SummaryMetrics;
}

export const BaselineVsAiChart: React.FC<BaselineVsAiChartProps> = ({ data }) => {
  const chartData = [
    {
      name: 'Baseline (Fixed Retry)',
      amount: data.baseline.amount_recovered_inr,
      amountInLakhs: data.baseline.amount_recovered_inr / 100000,
      recoveryRate: data.baseline.recovery_rate,
      color: '#3A4657',
      type: 'Fixed Schedule (every 12h / 24h)',
    },
    {
      name: 'Full AI Recovery Agent',
      amount: data.full_ai.amount_recovered_inr,
      amountInLakhs: data.full_ai.amount_recovered_inr / 100000,
      recoveryRate: data.full_ai.recovery_rate,
      color: '#5B94FF',
      type: 'Adaptive Retry + Multi-Channel Nudge',
    },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      const isAI = item.name.includes('AI');
      return (
        <div className="bg-[#12181F] border border-[#232B36] p-4 rounded-xl shadow-xl">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <p className="text-xs font-semibold text-white">{item.name}</p>
          </div>
          <div className="space-y-1.5 font-mono text-xs">
            <div className="flex justify-between gap-6 text-[#8A93A3]">
              <span>Amount Recovered:</span>
              <span className="text-white font-bold">{formatINR(item.amount)}</span>
            </div>
            <div className="flex justify-between gap-6 text-[#8A93A3]">
              <span>Lakhs Notation:</span>
              <span className="text-white font-medium">{formatINRLakhs(item.amount, 2)}</span>
            </div>
            <div className="flex justify-between gap-6 text-[#8A93A3]">
              <span>Recovery Rate:</span>
              <span className={isAI ? 'text-[#3ECF8E] font-bold' : 'text-white'}>
                {item.recoveryRate.toFixed(1)}%
              </span>
            </div>
            <div className="pt-1.5 mt-1 border-t border-[#232B36] text-[11px] text-[#8A93A3]">
              Strategy: {item.type}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Visual Chart Card */}
      <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              Amount Recovered Comparison
              <span className="text-xs font-mono text-[#8A93A3] font-normal">
                (Total At Stake: {formatINRLakhs(data.total_at_stake_inr, 2)} / {formatINR(data.total_at_stake_inr)})
              </span>
            </h3>
            <p className="text-xs text-[#8A93A3] mt-1">
              Comparison between rigid fixed-interval retry schedules and Razorpay AI Adaptive Retry & Nudge system
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#3A4657]" />
              <span className="text-[#8A93A3]">Baseline</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#5B94FF]" />
              <span className="text-[#E5E9F0]">Full AI Agent</span>
            </div>
          </div>
        </div>

        {/* Recharts Bar Chart */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
              barCategoryGap="30%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2833" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#8A93A3', fontSize: 12, fontFamily: 'Inter' }}
                axisLine={{ stroke: '#232B36' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val) => `₹${val.toFixed(0)}L`}
                tick={{ fill: '#8A93A3', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: '#232B36' }}
                tickLine={false}
                domain={[0, 36]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.02)' }} />
              <Bar dataKey="amountInLakhs" radius={[8, 8, 0, 0]} maxBarSize={90}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Value Labels */}
        <div className="grid grid-cols-2 gap-4 mt-2 pt-4 border-t border-[#1F2833]">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0A0D12]/50 border border-[#232B36]/60">
            <span className="text-xs text-[#8A93A3]">Baseline Recovered:</span>
            <span className="text-sm font-bold font-mono text-[#8A93A3]">
              {formatINRLakhs(data.baseline.amount_recovered_inr, 2)} ({formatINR(data.baseline.amount_recovered_inr)})
            </span>
          </div>
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#5B94FF]/5 border border-[#5B94FF]/30">
            <span className="text-xs text-[#5B94FF]">Full AI Recovered:</span>
            <span className="text-sm font-bold font-mono text-[#3ECF8E]">
              {formatINRLakhs(data.full_ai.amount_recovered_inr, 2)} ({formatINR(data.full_ai.amount_recovered_inr)})
            </span>
          </div>
        </div>
      </div>

      {/* Deep-dive Uplift Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#8A93A3] mb-1">
              <span>Additional Revenue</span>
              <ArrowUpRight className="w-4 h-4 text-[#3ECF8E]" />
            </div>
            <div className="text-2xl font-bold font-mono text-[#3ECF8E]">
              +{formatINRLakhs(data.uplift.additional_revenue_recovered_inr, 2)}
            </div>
            <div className="text-xs font-mono text-[#8A93A3] mt-0.5">
              +{formatINR(data.uplift.additional_revenue_recovered_inr)} net gain
            </div>
          </div>
          <div className="text-[11px] text-[#8A93A3] mt-3 pt-2.5 border-t border-[#1F2833]">
            Recovered directly from prevented churn and timely retries
          </div>
        </div>

        <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#8A93A3] mb-1">
              <span>Relative Revenue Uplift</span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#3ECF8E]/10 text-[#3ECF8E] border border-[#3ECF8E]/30">
                +{data.uplift.relative_amount_uplift.toFixed(1)}%
              </span>
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {formatPercent(data.uplift.relative_amount_uplift, true)}
            </div>
            <div className="text-xs text-[#8A93A3] mt-0.5">
              Growth over baseline amount recovered
            </div>
          </div>
          <div className="text-[11px] text-[#8A93A3] mt-3 pt-2.5 border-t border-[#1F2833]">
            ₹19.7L baseline → ₹31.7L with AI Agent
          </div>
        </div>

        <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#8A93A3] mb-1">
              <span>Recovery Rate Expansion</span>
              <CheckCircle className="w-4 h-4 text-[#5B94FF]" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">
              {data.full_ai.recovery_rate}%
              <span className="text-xs font-mono text-[#8A93A3] font-normal ml-2">
                (was {data.baseline.recovery_rate}%)
              </span>
            </div>
            <div className="text-xs text-[#3ECF8E] font-mono mt-0.5">
              +{data.uplift.relative_recovery_rate_uplift}% relative rate lift
            </div>
          </div>
          <div className="text-[11px] text-[#8A93A3] mt-3 pt-2.5 border-t border-[#1F2833]">
            {data.total_transactions.toLocaleString()} transactions evaluated in simulation
          </div>
        </div>
      </div>
    </div>
  );
};
