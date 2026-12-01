'use client';

import React, { useState, useMemo } from 'react';
import { Goal } from '@/types';
import GoalCard from '@/components/goals/GoalCard';
import EmptyState from '@/components/dashboard/EmptyState';
import { Search, SlidersHorizontal, Target } from 'lucide-react';

interface GoalListProps {
  goals: Goal[];
}

const FILTERS = [
  { value: 'all', label: 'Semua' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Tercapai' },
  { value: 'abandoned', label: 'Dibatalkan' },
];

export default function GoalList({ goals }: GoalListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredGoals = useMemo(() => {
    return goals.filter((goal) => {
      const matchesSearch = goal.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || goal.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [goals, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Search & Filter bar */}
      <div className="bg-white rounded-3xl p-3.5 sm:p-4 border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] flex flex-col lg:flex-row lg:items-center gap-3">
        {/* Search */}
        <div className="flex-1 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] focus-within:bg-white focus-within:border-[#F5C518] focus-within:ring-4 focus-within:ring-[#F5C518]/15 transition-all">
          <Search className="w-4 h-4 text-[#9CA3AF] shrink-0" />
          <input
            type="text"
            placeholder="Cari target tabungan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 min-w-0 bg-transparent text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] outline-none"
          />
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="hidden lg:flex items-center justify-center w-8 h-8 rounded-xl bg-[#FAFAFA] border border-[#EAEAEA] mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#6B7280]" />
          </div>
          {FILTERS.map((f) => {
            const active = statusFilter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#F5C518] text-[#111827] shadow-[0_2px_10px_rgba(245,197,24,0.28)] border border-[#EAB308]/40'
                    : 'bg-[#FAFAFA] text-[#6B7280] hover:bg-[#FFFBEB] hover:text-[#111827] border border-[#EAEAEA]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count */}
      {filteredGoals.length > 0 && (
        <p className="text-sm text-[#6B7280] font-medium">
          Menampilkan <span className="font-bold text-[#111827] tabular-nums">{filteredGoals.length}</span> goal
        </p>
      )}

      {/* Grid */}
      {filteredGoals.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {filteredGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)]">
          <EmptyState
            icon={<Target className="w-7 h-7 text-[#854D0E]" />}
            title={searchQuery ? 'Goal tidak ditemukan' : 'Belum ada goal'}
            description={
              searchQuery
                ? 'Coba kata kunci lain atau ubah filter status.'
                : 'Mulai membuat goal pertama kamu dan pantau progres tabunganmu!'
            }
            actionLabel={!searchQuery ? 'Buat Goal Sekarang' : undefined}
            actionHref={!searchQuery ? '/goals/new' : undefined}
          />
        </div>
      )}
    </div>
  );
}
