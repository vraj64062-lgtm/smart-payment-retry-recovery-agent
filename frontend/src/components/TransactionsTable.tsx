import React, { useState, useMemo } from 'react';
import { Transaction, FailureReason } from '../types';
import { formatINR } from '../lib/formatters';
import { Search, Filter, ChevronLeft, ChevronRight, CheckCircle2, XCircle, ArrowUpRight, MessageSquareCode } from 'lucide-react';

interface TransactionsTableProps {
  transactions: Transaction[];
}

export const TransactionsTable: React.FC<TransactionsTableProps> = ({ transactions }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReason, setSelectedReason] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const failureReasons: string[] = [
    'ALL',
    'Insufficient Funds',
    'Bank Server Error',
    'Network Issue',
    'Expired Card',
    'Card Blocked',
    'Other',
  ];

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.transaction_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.customer_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.error_code.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesReason =
        selectedReason === 'ALL' || t.failure_reason === selectedReason;

      const matchesStatus =
        selectedStatus === 'ALL' ||
        (selectedStatus === 'RECOVERED' && t.recovered) ||
        (selectedStatus === 'FAILED' && !t.recovered) ||
        (selectedStatus === 'NUDGE' && t.status.includes('Nudge'));

      return matchesSearch && matchesReason && matchesStatus;
    });
  }, [transactions, searchQuery, selectedReason, selectedStatus]);

  const totalPages = Math.ceil(filteredTransactions.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getStatusBadge = (t: Transaction) => {
    if (t.status === 'Recovered via AI Retry') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#3ECF8E]/10 text-[#3ECF8E] border border-[#3ECF8E]/30 whitespace-nowrap">
          <CheckCircle2 className="w-3 h-3" /> AI Retry Recovered
        </span>
      );
    }
    if (t.status === 'Recovered via Nudge') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#5B94FF]/10 text-[#5B94FF] border border-[#5B94FF]/30 whitespace-nowrap">
          <MessageSquareCode className="w-3 h-3" /> Nudge Converted
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#E8A33D]/10 text-[#E8A33D] border border-[#E8A33D]/30 whitespace-nowrap">
        <XCircle className="w-3 h-3" /> Unrecovered
      </span>
    );
  };

  const getChannelBadge = (t: Transaction) => {
    if (t.channel_used === 'WhatsApp') {
      return (
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20">
          WhatsApp
        </span>
      );
    }
    if (t.channel_used === 'SMS') {
      return (
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#5B94FF]/10 text-[#5B94FF] border border-[#5B94FF]/20">
          SMS
        </span>
      );
    }
    if (t.channel_used === 'Email') {
      return (
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#E8A33D]/10 text-[#E8A33D] border border-[#E8A33D]/20">
          Email
        </span>
      );
    }
    return (
      <span className="text-[11px] font-mono text-[#8A93A3]">
        Auto-Retry ({t.retry_attempts}x)
      </span>
    );
  };

  return (
    <div className="bg-[#12181F] border border-[#232B36] rounded-[14px] p-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            Simulated Transaction Log
            <span className="text-xs font-mono text-[#8A93A3] font-normal">
              ({filteredTransactions.length} records matched)
            </span>
          </h3>
          <p className="text-xs text-[#8A93A3] mt-0.5">
            Audit trail of AI classification, retry timing policies, and customer recovery channels
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8A93A3] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search txn, cust, code..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-[#0A0D12] border border-[#232B36] rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-[#8A93A3] focus:outline-none focus:border-[#5B94FF] w-48 font-mono"
            />
          </div>

          {/* Reason Filter */}
          <select
            value={selectedReason}
            onChange={(e) => {
              setSelectedReason(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#0A0D12] border border-[#232B36] rounded-lg px-2.5 py-1.5 text-xs text-[#E5E9F0] focus:outline-none focus:border-[#5B94FF] font-mono"
          >
            {failureReasons.map((r) => (
              <option key={r} value={r} className="bg-[#12181F]">
                {r === 'ALL' ? 'All Reasons' : r}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#0A0D12] border border-[#232B36] rounded-lg px-2.5 py-1.5 text-xs text-[#E5E9F0] focus:outline-none focus:border-[#5B94FF] font-mono"
          >
            <option value="ALL" className="bg-[#12181F]">All Statuses</option>
            <option value="RECOVERED" className="bg-[#12181F]">All Recovered</option>
            <option value="NUDGE" className="bg-[#12181F]">Nudge Converted</option>
            <option value="FAILED" className="bg-[#12181F]">Unrecovered</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto border border-[#232B36] rounded-xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#0A0D12] text-[#8A93A3] font-mono uppercase tracking-wider text-[11px] border-b border-[#232B36]">
            <tr>
              <th className="px-4 py-3">Transaction ID</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Failure Reason & Code</th>
              <th className="px-4 py-3">Recovery Status</th>
              <th className="px-4 py-3">Channel / Mechanism</th>
              <th className="px-4 py-3">AI Retry Policy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F2833] font-mono">
            {paginatedData.length > 0 ? (
              paginatedData.map((t) => (
                <tr
                  key={t.transaction_id}
                  className="hover:bg-[#1A222C]/60 transition-colors"
                >
                  <td className="px-4 py-3 text-white font-medium">
                    <div>{t.transaction_id}</div>
                    <div className="text-[10px] text-[#8A93A3]">{t.customer_id}</div>
                  </td>
                  <td className="px-4 py-3 text-white font-bold text-sm">
                    {formatINR(t.amount_inr, 2)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-[#E5E9F0] font-sans font-medium">{t.failure_reason}</div>
                    <div className="text-[10px] text-[#8A93A3]">{t.error_code}</div>
                  </td>
                  <td className="px-4 py-3">
                    {getStatusBadge(t)}
                  </td>
                  <td className="px-4 py-3">
                    {getChannelBadge(t)}
                  </td>
                  <td className="px-4 py-3 text-[#8A93A3] text-[11px]">
                    <span className="text-[#E5E9F0] font-sans">{t.optimal_retry_time}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-[#8A93A3]">
                  No simulated transactions matched your filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between text-xs text-[#8A93A3] pt-2">
        <div className="font-mono">
          Showing {filteredTransactions.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} to{' '}
          {Math.min(currentPage * pageSize, filteredTransactions.length)} of{' '}
          {filteredTransactions.length} entries
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-[#232B36] bg-[#0A0D12] text-[#8A93A3] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono px-2 text-white">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-[#232B36] bg-[#0A0D12] text-[#8A93A3] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
