import React from 'react';
import { LucideIcon, TrendingUp, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface StatCardProps {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  badge?: {
    text: string;
    type: 'positive' | 'neutral' | 'accent' | 'warning';
  };
  iconType?: 'trending' | 'check' | 'shield' | 'zap';
  tooltip?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  id,
  title,
  value,
  subtitle,
  badge,
  iconType = 'trending',
}) => {
  const getIcon = () => {
    switch (iconType) {
      case 'trending':
        return <TrendingUp className="w-4 h-4 text-[#3ECF8E]" />;
      case 'check':
        return <CheckCircle2 className="w-4 h-4 text-[#5B94FF]" />;
      case 'shield':
        return <ShieldCheck className="w-4 h-4 text-[#3ECF8E]" />;
      case 'zap':
        return <Zap className="w-4 h-4 text-[#E8A33D]" />;
      default:
        return <TrendingUp className="w-4 h-4 text-[#3ECF8E]" />;
    }
  };

  const getBadgeStyle = () => {
    if (!badge) return '';
    switch (badge.type) {
      case 'positive':
        return 'bg-[#3ECF8E]/10 text-[#3ECF8E] border-[#3ECF8E]/30';
      case 'accent':
        return 'bg-[#5B94FF]/10 text-[#5B94FF] border-[#5B94FF]/30';
      case 'warning':
        return 'bg-[#E8A33D]/10 text-[#E8A33D] border-[#E8A33D]/30';
      default:
        return 'bg-[#3A4657]/40 text-[#8A93A3] border-[#3A4657]';
    }
  };

  return (
    <div
      id={id}
      className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-5 flex flex-col justify-between hover:border-[#3A4657] transition-colors"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-medium text-[#8A93A3] tracking-wide uppercase">
          {title}
        </span>
        <div className="flex items-center gap-1.5">
          {badge && (
            <span
              className={`text-[11px] font-mono font-medium px-2 py-0.5 rounded-full border whitespace-nowrap ${getBadgeStyle()}`}
            >
              {badge.text}
            </span>
          )}
          <div className="p-1 rounded bg-[#1A222C] border border-[#232B36]">
            {getIcon()}
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="text-3xl font-bold font-mono tracking-tight text-white">
          {value}
        </div>
        <div className="text-xs text-[#8A93A3] font-medium flex items-center gap-1.5">
          {subtitle}
        </div>
      </div>
    </div>
  );
};
