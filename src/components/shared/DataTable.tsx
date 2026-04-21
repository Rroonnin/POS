// ============================================
// DataTable — Reusable Sortable, Paginated Table
// ============================================

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Search } from 'lucide-react';

interface Column {
  key: string;
  header: string;
  sortable?: boolean;
  width?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render?: (row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  total?: number;
  page?: number;
  limit?: number;
  onPageChange?: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  onRowClick?: (row: unknown) => void;
  onSort?: (key: string, order: 'asc' | 'desc') => void;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  searchValue?: string;
  isLoading?: boolean;
  emptyMessage?: string;
  rowClassName?: string;
}

export default function DataTable({
  columns,
  data,
  total = data.length,
  page = 1,
  limit = 20,
  onPageChange,
  onLimitChange,
  onRowClick,
  onSort,
  searchPlaceholder = 'Cari...',
  onSearch,
  searchValue = '',
  isLoading = false,
  emptyMessage = 'Tidak ada data',
  rowClassName = '',
}: DataTableProps) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const handleSort = (key: string) => {
    if (!onSort) return;
    const newOrder = sortKey === key && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortKey(key);
    setSortOrder(newOrder);
    onSort(key, newOrder);
  };

  const totalPages = Math.ceil(total / limit);
  const startItem = total > 0 ? (page - 1) * limit + 1 : 0;
  const endItem = Math.min(page * limit, total);

  return (
    <div className="w-full">
      {/* Search Bar */}
      {onSearch && (
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-4 bg-[#0a0f1c] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1] transition-colors"
          />
        </div>
      )}

      {/* Table */}
      <div className="border border-[#1f2937] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#111827]">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    style={{ width: col.width }}
                    className={`px-4 py-3 text-left text-xs font-semibold text-[#9ca3af] uppercase tracking-wider ${
                      col.sortable ? 'cursor-pointer select-none hover:text-[#f9fafb]' : ''
                    }`}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    <div className="flex items-center gap-1">
                      {col.header}
                      {col.sortable && sortKey === col.key && (
                        sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2937]">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="bg-[#030712]">
                    {columns.map((_col: Column, j: number) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-4 bg-[#1f2937] rounded animate-pulse" style={{ width: `${60 + (j % 3) * 20}%` }} />
                      </td>
                    ))}
                  </tr>
                ))
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-8 h-8 text-[#374151]" />
                      <p className="text-[#6b7280] text-sm">{emptyMessage}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((row, i) => (
                  <tr
                    key={i}
                    onClick={() => onRowClick?.(row)}
                    className={`bg-[#030712] hover:bg-[#111827] transition-colors ${
                      onRowClick ? 'cursor-pointer' : ''
                    } ${rowClassName}`}
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-4 py-3 text-[#f9fafb]">
                        {col.render ? col.render(row) : (row[col.key] as React.ReactNode) ?? '-'}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-[#1f2937] bg-[#0a0f1c]">
            <div className="flex items-center gap-4">
              <span className="text-xs text-[#6b7280]">
                {startItem}-{endItem} dari {total}
              </span>
              {onLimitChange && (
                <select
                  value={limit}
                  onChange={(e) => onLimitChange(Number(e.target.value))}
                  className="h-7 px-2 bg-[#030712] border border-[#1f2937] rounded text-xs text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onPageChange?.(page - 1)}
                disabled={page <= 1}
                className="h-7 w-7 flex items-center justify-center rounded-md border border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => onPageChange?.(pageNum)}
                    className={`h-7 min-w-[28px] px-1.5 flex items-center justify-center rounded-md text-xs font-medium transition-colors ${
                      page === pageNum
                        ? 'bg-[#6366f1] text-white'
                        : 'border border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => onPageChange?.(page + 1)}
                disabled={page >= totalPages}
                className="h-7 w-7 flex items-center justify-center rounded-md border border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
