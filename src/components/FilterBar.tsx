"use client";

import { FilterState, SortField, TimeRange } from "@/lib/types";
import { ArrowUpDown, Clock, Search, Download } from "lucide-react";

interface Props {
  filter: FilterState;
  onChange: (filter: FilterState) => void;
  onExport: () => void;
  videoCount: number;
}

export default function FilterBar({ filter, onChange, onExport, videoCount }: Props) {
  const sortOptions: { value: SortField; label: string }[] = [
    { value: "viewCount", label: "Views" },
    { value: "likeCount", label: "Likes" },
    { value: "commentCount", label: "Comments" },
    { value: "publishedAt", label: "Date" },
    { value: "engagementRate", label: "Engagement" },
  ];

  const timeOptions: { value: TimeRange; label: string }[] = [
    { value: "7d", label: "7 days" },
    { value: "30d", label: "30 days" },
    { value: "90d", label: "90 days" },
    { value: "1y", label: "1 year" },
    { value: "all", label: "All time" },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-surface-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filter.search}
            onChange={(e) => onChange({ ...filter, search: e.target.value })}
            placeholder="Search videos..."
            className="bg-surface-800/50 border border-surface-700/50 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-surface-500 focus:outline-none focus:border-brand-500/50 w-48"
          />
        </div>
        <div className="flex items-center gap-1 bg-surface-800/50 border border-surface-700/50 rounded-lg p-1">
          <ArrowUpDown className="w-3.5 h-3.5 text-surface-400 ml-2" />
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() =>
                onChange({
                  ...filter,
                  sortField: opt.value,
                  sortDirection: filter.sortField === opt.value && filter.sortDirection === "desc" ? "asc" : "desc",
                })
              }
              className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                filter.sortField === opt.value
                  ? "bg-brand-600 text-white"
                  : "text-surface-400 hover:text-surface-300"
              }`}
            >
              {opt.label}
              {filter.sortField === opt.value && (
                <span className="ml-0.5">{filter.sortDirection === "desc" ? "\u2193" : "\u2191"}</span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-surface-800/50 border border-surface-700/50 rounded-lg p-1">
          <Clock className="w-3.5 h-3.5 text-surface-400 ml-2" />
          {timeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onChange({ ...filter, timeRange: opt.value })}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                filter.timeRange === opt.value
                  ? "bg-surface-700 text-white"
                  : "text-surface-400 hover:text-surface-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-800/50 border border-surface-700/50 text-xs text-surface-300 hover:text-white hover:border-surface-600 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export</span>
        </button>
        <span className="text-xs text-surface-500">{videoCount} videos</span>
      </div>
    </div>
  );
}
