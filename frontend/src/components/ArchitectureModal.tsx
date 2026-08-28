import React from 'react';
import { X, ArrowDown, ArrowRight, ShieldCheck, Clock, Send, BarChart3, Database } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#12181F] border border-[#232B36] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#232B36] mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#5B94FF]/10 text-[#5B94FF] border border-[#5B94FF]/30">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Technical Architecture & AI Decision Flow
              </h2>
              <p className="text-xs text-[#8A93A3]">
                Smart Payment Retry & Recovery Agent (Razorpay Track 3)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-[#232B36] bg-[#0A0D12] text-[#8A93A3] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Architecture Pipeline Visualizer */}
        <div className="space-y-4">
          {/* Step 1: Input Dataset */}
          <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-[#232B36] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#1F2833] text-[#5B94FF] font-mono text-xs flex items-center justify-center font-bold">
                1
              </span>
              <div>
                <h4 className="text-xs font-bold text-white font-mono">
                  Failed Transaction Stream (5,000 records · ₹46.4L)
                </h4>
                <p className="text-[11px] text-[#8A93A3]">
                  Ingests raw gateway webhooks with error codes, issuer bank metadata, and amounts
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#3ECF8E]/10 text-[#3ECF8E] border border-[#3ECF8E]/30">
              Validated
            </span>
          </div>

          <div className="flex justify-center my-1">
            <ArrowDown className="w-4 h-4 text-[#5B94FF]" />
          </div>

          {/* Step 2: Failure Classifier */}
          <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-[#232B36] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#5B94FF]/20 text-[#5B94FF] font-mono text-xs flex items-center justify-center font-bold">
                2
              </span>
              <div>
                <h4 className="text-xs font-bold text-white font-mono flex items-center gap-2">
                  AI Failure Classifier
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3ECF8E]" />
                </h4>
                <p className="text-[11px] text-[#8A93A3]">
                  100% accuracy rule & ML classifier mapping codes into Recoverable vs Unrecoverable
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-[#3ECF8E]">100% Accuracy</span>
          </div>

          <div className="flex justify-center my-1">
            <ArrowDown className="w-4 h-4 text-[#5B94FF]" />
          </div>

          {/* Step 3: Dual Branch Routing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Branch A: Recoverable */}
            <div className="p-4 rounded-xl bg-[#5B94FF]/5 border border-[#5B94FF]/30 space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#5B94FF]" />
                <h4 className="text-xs font-bold text-[#5B94FF] uppercase tracking-wide">
                  Recoverable (2,933 txns)
                </h4>
              </div>
              <p className="text-[11px] text-[#8A93A3] leading-relaxed">
                <strong className="text-white">Retry-Timing Engine</strong> predicts optimal re-execution window based on salary cycles (1st/5th of month), issuer bank downtime telemetry, and dynamic jitter.
              </p>
              <div className="pt-2 text-[11px] font-mono text-[#3ECF8E] flex justify-between">
                <span>Recovery Rate:</span>
                <span className="font-bold">Up to 93.9%</span>
              </div>
            </div>

            {/* Branch B: Unrecoverable */}
            <div className="p-4 rounded-xl bg-[#E8A33D]/5 border border-[#E8A33D]/30 space-y-2">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-[#E8A33D]" />
                <h4 className="text-xs font-bold text-[#E8A33D] uppercase tracking-wide">
                  Unrecoverable (2,067 txns)
                </h4>
              </div>
              <p className="text-[11px] text-[#8A93A3] leading-relaxed">
                <strong className="text-white">Recovery Nudge System</strong> ceases wasted retries and dispatches WhatsApp / SMS / Email interactive checkout links to replace expired/blocked cards.
              </p>
              <div className="pt-2 text-[11px] font-mono text-[#E8A33D] flex justify-between">
                <span>Campaign ROI:</span>
                <span className="font-bold">555x (₹4.5L saved)</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center my-1">
            <ArrowDown className="w-4 h-4 text-[#5B94FF]" />
          </div>

          {/* Step 4: Analytics Dashboard */}
          <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-[#232B36] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#3ECF8E]/20 text-[#3ECF8E] font-mono text-xs flex items-center justify-center font-bold">
                4
              </span>
              <div>
                <h4 className="text-xs font-bold text-white font-mono flex items-center gap-2">
                  Ops Analytics & Revenue Uplift Layer
                  <BarChart3 className="w-3.5 h-3.5 text-[#3ECF8E]" />
                </h4>
                <p className="text-[11px] text-[#8A93A3]">
                  Calculates real-time baseline vs AI uplift (+60.5% ₹ lift, +57.1% rate lift), reason metrics & funnel logs
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-[#3ECF8E] font-bold">+₹11.9L net gain</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-[#232B36] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#1F2937] hover:bg-[#374151] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
