'use client';

import React, { useState, useMemo } from 'react';
import { Goal } from '@/types';
import GoalCard from '@/components/goals/GoalCard';
import EmptyState from '@/components/dashboard/EmptyState';
import { Search, SlidersHorizontal } from 'lucide-react';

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
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-2xl border-2 border-border-light bg-bg-subtle focus-within:bg-white focus-within:border-yellow-brand focus-within:ring-2 focus-within:ring-yellow-brand/20 transition-all">
          <Search className="w-4 h-4 text-text-tertiary shrink-0" />
          <input
            type="text"
            placeholder="Cari goal..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 min-w-0 bg-transparent text-sm font-medium text-dark-800 placeholder:text-text-tertiary outline-none"
          />
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <SlidersHorizontal className="w-4 h-4 text-text-tertiary shrink-0" />
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                statusFilter === f.value
                  ? 'text-dark-800 shadow-glow-yellow-sm'
                  : 'bg-bg-subtle text-text-secondary hover:bg-yellow-50 hover:text-yellow-600 border border-border-light'
              }`}
              style={statusFilter === f.value ? { background: 'linear-gradient(135deg, #F5C518, #FFE55A)', border: 'none' } : {}}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      {filteredGoals.length > 0 && (
        <p className="text-sm text-text-tertiary font-medium">
          Menampilkan <span className="font-bold text-dark-800">{filteredGoals.length}</span> goal
        </p>
      )}

      {/* Grid */}
      {filteredGoals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-border-light"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
          <EmptyState
            icon="🎯"
            title={searchQuery ? 'Goal tidak ditemukan' : 'Belum ada goal'}
            description={
              searchQuery
                ? 'Coba kata kunci lain atau hapus filter'
                : 'Mulai membuat goal pertama kamu dan track progress tabunganmu!'
            }
            actionLabel={!searchQuery ? 'Buat Goal Sekarang' : undefined}
            actionHref={!searchQuery ? '/goals/new' : undefined}
          />
        </div>
      )}
    </div>
  );
}
