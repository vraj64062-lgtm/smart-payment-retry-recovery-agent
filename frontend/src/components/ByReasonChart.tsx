import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { FailureReasonStat } from '../types';
import { Info, AlertCircle, Sparkles, Send } from 'lucide-react';

interface ByReasonChartProps {
  data: FailureReasonStat[];
}

export const ByReasonChart: React.FC<ByReasonChartProps> = ({ data }) => {
  const chartData = data.map((item) => ({
    reason: item.reason,
    'Baseline Retry (%)': item.baseline_rate,
    'Adaptive AI (%)': item.adaptive_rate,
    count: item.count,
    isUnrecoverable: item.isUnrecoverable,
    description: item.description,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const item = data.find((d) => d.reason === label);
      const isUnrec = item?.isUnrecoverable;
      return (
        <div className="bg-[#12181F] border border-[#232B36] p-4 rounded-xl shadow-xl max-w-sm">
          <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-[#232B36]">
            <p className="text-xs font-bold text-white">{label}</p>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1F2937] text-[#8A93A3] border border-[#3A4657]">
              {item?.count.toLocaleString()} txns
            </span>
          </div>

          {isUnrec ? (
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-[#E8A33D] font-mono text-[11px]">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Unrecoverable via Retries (0%)</span>
              </div>
              <p className="text-[#8A93A3] text-[11px] leading-relaxed">
                {item?.description}
              </p>
            </div>
          ) : (
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between gap-6 text-[#8A93A3]">
                <span>Baseline Recovery:</span>
                <span className="text-white font-medium">{payload[0]?.value}%</span>
              </div>
              <div className="flex justify-between gap-6 text-[#8A93A3]">
                <span>Adaptive AI Recovery:</span>
                <span className="text-[#3ECF8E] font-bold">{payload[1]?.value}%</span>
              </div>
              <div className="flex justify-between gap-6 text-[#8A93A3]">
                <span>Net Efficiency Gain:</span>
                <span className="text-[#5B94FF] font-semibold">
                  +{(payload[1]?.value - payload[0]?.value).toFixed(1)}% pts
                </span>
              </div>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Main Grouped Bar Chart */}
      <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              Recovery Rate by Failure Category
            </h3>
            <p className="text-xs text-[#8A93A3] mt-1">
              Evaluates AI-predicted retry timing vs fixed retry across 5,000 failure events
            </p>
          </div>
        </div>

        {/* Grouped Bar Chart */}
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 20, left: -10, bottom: 20 }}
              barGap={4}
              barCategoryGap="24%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2833" vertical={false} />
              <XAxis
                dataKey="reason"
                tick={{ fill: '#8A93A3', fontSize: 11, fontFamily: 'Inter' }}
                axisLine={{ stroke: '#232B36' }}
                tickLine={false}
                interval={0}
              />
              <YAxis
                tickFormatter={(val) => `${val}%`}
                tick={{ fill: '#8A93A3', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: '#232B36' }}
                tickLine={false}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.02)' }} />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: '16px', fontSize: '12px' }}
                formatter={(value) => (
                  <span className="text-[#8A93A3] text-xs font-mono">{value}</span>
                )}
              />
              <Bar
                dataKey="Baseline Retry (%)"
                fill="#3A4657"
                radius={[4, 4, 0, 0]}
                maxBarSize={36}
              />
              <Bar
                dataKey="Adaptive AI (%)"
                fill="#5B94FF"
                radius={[4, 4, 0, 0]}
                maxBarSize={36}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Essential Note / Caption mandated in specification */}
        <div className="mt-4 p-3.5 bg-[#0A0D12] border border-[#232B36] rounded-xl flex items-start gap-3 text-xs text-[#8A93A3]">
          <Info className="w-4 h-4 text-[#5B94FF] shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white">Why Expired Card & Card Blocked show 0%:</span>{' '}
            Retrying unrecoverable errors on the card network degrades merchant standing and incurs interchange penalties.
            The AI failure classifier marks these immediately as unrecoverable and reroutes them to the{' '}
            <span className="text-[#3ECF8E] font-medium">Multi-Channel Recovery Nudge Flow</span> (WhatsApp / SMS / Email).
          </div>
        </div>
      </div>

      {/* Failure Category Deep-Dive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((item) => {
          const isUnrec = item.isUnrecoverable;
          const lift = item.adaptive_rate - item.baseline_rate;
          return (
            <div
              key={item.reason}
              className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between hover:border-[#3A4657] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm font-semibold text-white">{item.reason}</h4>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1A222C] text-[#8A93A3] border border-[#232B36]">
                    {item.count} txns ({((item.count / 5000) * 100).toFixed(1)}%)
                  </span>
                </div>

                <p className="text-xs text-[#8A93A3] leading-relaxed mb-4 min-h-[48px]">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#1F2833] flex items-center justify-between">
                {isUnrec ? (
                  <div className="flex items-center justify-between w-full text-xs font-mono">
                    <span className="text-[#E8A33D] flex items-center gap-1.5">
                      <Send className="w-3.5 h-3.5" /> Routed to Nudge
                    </span>
                    <span className="text-[#8A93A3]">0 retries wasted</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full text-xs font-mono">
                    <div>
                      <span className="text-[#8A93A3]">Baseline: </span>
                      <span className="text-white">{item.baseline_rate}%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#3ECF8E]" />
                      <span className="text-[#3ECF8E] font-bold">
                        {item.adaptive_rate}% ({lift >= 0 ? `+${lift.toFixed(1)}%` : `${lift.toFixed(1)}%`})
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
