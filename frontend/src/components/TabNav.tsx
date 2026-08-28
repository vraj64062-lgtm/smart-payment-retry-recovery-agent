import React from 'react';
import { ActiveTab } from '../types';
import { BarChart3, Split, MessageSquareCode, Table2 } from 'lucide-react';

interface TabNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const TabNav: React.FC<TabNavProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'baseline-vs-ai',
      label: 'Baseline vs AI',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: 'by-reason',
      label: 'By Failure Reason',
      icon: <Split className="w-4 h-4" />,
    },
    {
      id: 'nudge-funnel',
      label: 'Recovery Nudge Funnel',
      icon: <MessageSquareCode className="w-4 h-4" />,
    },
    {
      id: 'transactions',
      label: 'Transaction Audit Log',
      icon: <Table2 className="w-4 h-4" />,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#12181F] border border-[#232B36] rounded-xl">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            id={`tab-btn-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer ${
              isActive
                ? 'bg-[#1F2937] text-white shadow-sm border border-[#3A4657]'
                : 'text-[#8A93A3] hover:text-[#E5E9F0] hover:bg-[#1A222C]'
            }`}
          >
            <span className={isActive ? 'text-[#5B94FF]' : 'text-[#8A93A3]'}>
              {tab.icon}
            </span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
