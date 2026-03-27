"use client";

import { VideoMetrics } from "@/lib/types";
import { formatNumber } from "@/lib/format";
import { Eye, ThumbsUp, MessageCircle, TrendingUp, Gauge, CalendarClock } from "lucide-react";

interface Props {
  metrics: VideoMetrics;
}

export default function MetricsOverview({ metrics }: Props) {
  const cards = [
    {
      icon: Eye,
      label: "Avg. Views",
      value: formatNumber(metrics.avgViews),
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      icon: ThumbsUp,
      label: "Avg. Likes",
      value: formatNumber(metrics.avgLikes),
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      icon: MessageCircle,
      label: "Avg. Comments",
      value: formatNumber(metrics.avgComments),
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      icon: TrendingUp,
      label: "Engagement Rate",
      value: `${metrics.avgEngagementRate.toFixed(2)}%`,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      icon: Gauge,
      label: "Total Views",
      value: formatNumber(metrics.totalViews),
      color: "text-rose-400",
      bg: "bg-rose-500/10",
    },
    {
      icon: CalendarClock,
      label: "Uploads/Week",
      value: String(metrics.uploadFrequency),
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => (
        <div key={card.label} className="glass rounded-xl px-4 py-4 group hover:border-surface-600/50 transition-colors">
          <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
            <card.icon className={`w-4 h-4 ${card.color}`} />
          </div>
          <p className="text-lg font-bold text-white">{card.value}</p>
          <p className="text-xs text-surface-400 mt-0.5">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
