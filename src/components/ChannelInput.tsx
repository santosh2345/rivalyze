"use client";

import { useState } from "react";
import { Search, Loader2, ArrowRight } from "lucide-react";

interface Props {
  onAnalyze: (input: string) => void;
  loading: boolean;
}

export default function ChannelInput({ onAnalyze, loading }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !loading) onAnalyze(value.trim());
  };

  const examples = [
    { label: "@mkbhd", value: "@mkbhd" },
    { label: "@veritasium", value: "@veritasium" },
    { label: "@fireship", value: "@fireship" },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 gradient-brand rounded-2xl opacity-20 group-focus-within:opacity-40 blur transition-opacity" />
        <div className="relative flex items-center bg-surface-900 rounded-2xl border border-surface-700/50 focus-within:border-brand-500/50 transition-colors">
          <Search className="w-5 h-5 text-surface-400 ml-5 shrink-0" />
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Paste a YouTube channel URL or @handle..."
            className="flex-1 bg-transparent px-4 py-4 text-base text-white placeholder:text-surface-500 focus:outline-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={!value.trim() || loading}
            className="mr-2 px-5 py-2.5 rounded-xl gradient-brand text-white text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Analyzing</span>
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Analyze</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
      <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
        <span className="text-xs text-surface-500">Try:</span>
        {examples.map((ex) => (
          <button
            key={ex.value}
            onClick={() => {
              setValue(ex.value);
              onAnalyze(ex.value);
            }}
            disabled={loading}
            className="text-xs px-3 py-1.5 rounded-full bg-surface-800/60 text-surface-300 hover:bg-surface-700/60 hover:text-white transition-colors disabled:opacity-50"
          >
            {ex.label}
          </button>
        ))}
      </div>
    </div>
  );
}
