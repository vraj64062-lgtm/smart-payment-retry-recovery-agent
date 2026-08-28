import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { NudgeFunnelData } from '../types';
import { formatINR, formatINRLakhs, formatROI } from '../lib/formatters';
import { MessageCircle, MessageSquare, Mail, Zap, TrendingUp, DollarSign } from 'lucide-react';

interface NudgeFunnelChartProps {
  data: NudgeFunnelData;
}

export const NudgeFunnelChart: React.FC<NudgeFunnelChartProps> = ({ data }) => {
  const COLORS = {
    WhatsApp: '#25D366',
    SMS: '#5B94FF',
    Email: '#E8A33D',
  };

  const chartData = data.channel_breakdown.map((ch) => ({
    name: ch.channel,
    value: ch.conversions,
    share: ch.share_pct,
    amount: ch.amount_recovered_inr,
    color: COLORS[ch.channel] || '#5B94FF',
  }));

  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-[#12181F] border border-[#232B36] p-3.5 rounded-xl shadow-xl font-mono text-xs">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-white font-bold">{item.name} Channel</span>
          </div>
          <div className="space-y-1 text-[#8A93A3]">
            <div className="flex justify-between gap-4">
              <span>Conversions:</span>
              <span className="text-white font-semibold">{item.value} txns</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Channel Share:</span>
              <span className="text-[#3ECF8E] font-semibold">{item.share}%</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Revenue Recovered:</span>
              <span className="text-white">{formatINR(item.amount)}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Top Split Layout: Chart on Left, Summary Stats on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Donut Chart of Channel Breakdown */}
        <div className="lg:col-span-5 bg-[#12181F] border border-[#232B36] rounded-[14px] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-base font-semibold text-white">
                Channel Conversion Mix
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#3ECF8E]/10 text-[#3ECF8E] border border-[#3ECF8E]/30">
                {data.converted} Converted
              </span>
            </div>
            <p className="text-xs text-[#8A93A3] mb-4">
              Share of successful customer updates via conversational nudge channels
            </p>
          </div>

          <div className="h-60 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<CustomPieTooltip />} />
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#12181F" strokeWidth={2} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Inner Center Metric */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold font-mono text-white">
                {data.converted}
              </span>
              <span className="text-[10px] uppercase font-mono text-[#8A93A3] tracking-wider">
                Total Saved
              </span>
            </div>
          </div>

          {/* Legend Items */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#1F2833]">
            {chartData.map((item) => (
              <div
                key={item.name}
                className="p-2 rounded-lg bg-[#0A0D12]/60 border border-[#232B36] flex flex-col items-center text-center"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-medium text-white">{item.name}</span>
                </div>
                <span className="text-xs font-bold font-mono text-white">
                  {item.value}
                </span>
                <span className="text-[10px] font-mono text-[#8A93A3]">
                  {item.share}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Key Funnel Metrics & Summary Stat List */}
        <div className="lg:col-span-7 bg-[#12181F] border border-[#232B36] rounded-[14px] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-base font-semibold text-white">
                Recovery Nudge Performance Summary
              </h3>
              <span className="text-xs font-mono text-[#E8A33D] flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> 2,067 Unrecoverable Cases
              </span>
            </div>
            <p className="text-xs text-[#8A93A3] mb-6">
              Nudges route customers with expired/blocked cards to frictionless payment update links
            </p>

            {/* High Impact Metric Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-[#232B36]">
                <div className="text-xs text-[#8A93A3] mb-1">Total Routed</div>
                <div className="text-2xl font-bold font-mono text-white">
                  {data.routed_to_nudge.toLocaleString()}
                </div>
                <div className="text-[11px] text-[#8A93A3] mt-0.5">Expired / blocked cards</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-[#232B36]">
                <div className="text-xs text-[#8A93A3] mb-1">Conversion Rate</div>
                <div className="text-2xl font-bold font-mono text-[#3ECF8E]">
                  {data.conversion_rate}%
                </div>
                <div className="text-[11px] text-[#8A93A3] mt-0.5">{data.converted} successful fixes</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-[#232B36] col-span-2 sm:col-span-1">
                <div className="text-xs text-[#8A93A3] mb-1">Campaign ROI</div>
                <div className="text-2xl font-bold font-mono text-[#E8A33D] flex items-center gap-1">
                  <TrendingUp className="w-5 h-5 text-[#E8A33D]" />
                  {formatROI(data.roi_multiple)}
                </div>
                <div className="text-[11px] text-[#8A93A3] mt-0.5">₹4.5L for ₹819 spend</div>
              </div>
            </div>

            {/* Detailed Funnel Step Rows */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#0A0D12]/40 border border-[#232B36] text-xs">
                <div className="flex items-center gap-2.5 text-[#8A93A3]">
                  <DollarSign className="w-4 h-4 text-[#3ECF8E]" />
                  <span>Gross Revenue Recovered by Nudges</span>
                </div>
                <span className="font-mono font-bold text-white text-sm">
                  {formatINR(data.amount_recovered_inr)} ({formatINRLakhs(data.amount_recovered_inr, 2)})
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-[#0A0D12]/40 border border-[#232B36] text-xs">
                <div className="flex items-center gap-2.5 text-[#8A93A3]">
                  <Zap className="w-4 h-4 text-[#E8A33D]" />
                  <span>Total Campaign Dispatch Cost</span>
                </div>
                <span className="font-mono font-bold text-[#E8A33D] text-sm">
                  {formatINR(data.campaign_cost_inr)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-[#5B94FF]/5 border border-[#5B94FF]/30 text-xs">
                <div className="flex items-center gap-2.5 text-[#5B94FF]">
                  <TrendingUp className="w-4 h-4 text-[#3ECF8E]" />
                  <span className="font-medium">Net Recovery Return Multiplier</span>
                </div>
                <span className="font-mono font-bold text-[#3ECF8E] text-sm">
                  {data.roi_multiple}x return on dispatch spend
                </span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-[#8A93A3] pt-4 mt-4 border-t border-[#1F2833]">
            *WhatsApp generates highest engagement (44.7%), while SMS and Email provide high-margin multi-channel safety nets.
          </div>
        </div>
      </div>

      {/* Deep-Dive Channel Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#25D366]/10 text-[#25D366]">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">WhatsApp Interactive</h4>
              </div>
              <span className="text-[11px] font-mono text-[#25D366] font-bold">
                218 Converted
              </span>
            </div>
            <p className="text-xs text-[#8A93A3] leading-relaxed">
              Sends 1-click Razorpay checkout link directly in WhatsApp chat with rich UPI/Card update CTAs.
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#1F2833] flex justify-between text-xs font-mono text-[#8A93A3]">
            <span>Cost: ~₹0.45/msg</span>
            <span className="text-white font-medium">{formatINR(203300)} saved</span>
          </div>
        </div>

        <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#5B94FF]/10 text-[#5B94FF]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">SMS Smart Fallback</h4>
              </div>
              <span className="text-[11px] font-mono text-[#5B94FF] font-bold">
                197 Converted
              </span>
            </div>
            <p className="text-xs text-[#8A93A3] leading-relaxed">
              Instant shortlink SMS triggers when WhatsApp is unread after 2 hours. High open rate on iOS & Android.
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#1F2833] flex justify-between text-xs font-mono text-[#8A93A3]">
            <span>Cost: ~₹0.15/msg</span>
            <span className="text-white font-medium">{formatINR(183750)} saved</span>
          </div>
        </div>

        <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#E8A33D]/10 text-[#E8A33D]">
                  <Mail className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">Branded Email Receipt</h4>
              </div>
              <span className="text-[11px] font-mono text-[#E8A33D] font-bold">
                73 Converted
              </span>
            </div>
            <p className="text-xs text-[#8A93A3] leading-relaxed">
              Official transaction failure advisory with detailed billing breakdown & subscription grace period notice.
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#1F2833] flex justify-between text-xs font-mono text-[#8A93A3]">
            <span>Cost: ~₹0.02/msg</span>
            <span className="text-white font-medium">{formatINR(67773)} saved</span>
          </div>
        </div>
      </div>
    </div>
  );
};
