"use client";

import { BarChart3, Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg gradient-brand flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Rival<span className="gradient-brand-text">yze</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-surface-400 bg-surface-800/50 px-3 py-1.5 rounded-full">
              <Zap className="w-3 h-3 text-amber-400" />
              <span>Competitor Intelligence</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
