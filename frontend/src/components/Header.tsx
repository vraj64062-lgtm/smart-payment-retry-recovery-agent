import React from 'react';
import { Sparkles, Network, RefreshCw, Layers } from 'lucide-react';
import { API_BASE_URL } from '../lib/api';

interface HeaderProps {
  isMockFallback: boolean;
  onRefresh: () => void;
  isLoading: boolean;
  onOpenArchitecture: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMockFallback,
  onRefresh,
  isLoading,
  onOpenArchitecture,
}) => {
  return (
    <header className="border-b border-[#232B36] bg-[#0A0D12]/90 backdrop-blur-md sticky top-0 z-30 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left branding and titles */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-mono font-medium tracking-wide uppercase px-2 py-0.5 rounded bg-[#5B94FF]/10 text-[#5B94FF] border border-[#5B94FF]/30">
              Track 3 · AI Revenue Recovery
            </span>
            <span className="text-[11px] font-mono text-[#8A93A3]">
              Razorpay AI Builder Hackathon 2026
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Smart Payment Retry & Recovery Agent
            <Sparkles className="w-5 h-5 text-[#5B94FF]" />
          </h1>

          <p className="text-xs sm:text-sm text-[#8A93A3] mt-0.5 font-medium">
            Simulated on 5,000 failed transactions · <span className="text-white font-mono font-semibold">₹46.4L</span> total at stake
          </p>
        </div>

        {/* Right side controls: Architecture + Data Status */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenArchitecture}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#232B36] bg-[#12181F] text-xs font-medium text-[#E5E9F0] hover:bg-[#1A222C] hover:border-[#3A4657] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#5B94FF]" />
            <span>AI Architecture</span>
          </button>

          {/* Live / Mock Status Badge */}
          <div
            title={
              isMockFallback
                ? `Running on verified simulation dataset. Target API: ${API_BASE_URL}`
                : `Connected to live API: ${API_BASE_URL}`
            }
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#232B36] bg-[#12181F] text-xs font-mono"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isMockFallback ? 'bg-[#3ECF8E] animate-pulse' : 'bg-[#3ECF8E]'
              }`}
            />
            <span className="text-[#8A93A3]">
              {isMockFallback ? 'Verified Simulation' : 'Live API'}
            </span>
          </div>

          {/* Refresh button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            title="Refresh simulation data"
            className="p-1.5 rounded-lg border border-[#232B36] bg-[#12181F] text-[#8A93A3] hover:text-white hover:border-[#3A4657] transition-colors disabled:opacity-40 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
