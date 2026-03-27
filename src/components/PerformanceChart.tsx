"use client";

import { useState } from "react";
import { VideoItem } from "@/lib/types";
import { formatNumber } from "@/lib/format";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  videos: VideoItem[];
}

type ChartMetric = "views" | "engagement" | "likes";

export default function PerformanceChart({ videos }: Props) {
  const [metric, setMetric] = useState<ChartMetric>("views");

  const chartData = [...videos]
    .sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
    .map((v) => ({
      name: new Date(v.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      views: v.viewCount,
      likes: v.likeCount,
      engagement: v.viewCount > 0 ? Math.round(((v.likeCount + v.commentCount) / v.viewCount) * 10000) / 100 : 0,
      title: v.title,
    }));

  const metrics: { key: ChartMetric; label: string; color: string }[] = [
    { key: "views", label: "Views", color: "#3b82f6" },
    { key: "likes", label: "Likes", color: "#10b981" },
    { key: "engagement", label: "Engagement %", color: "#f59e0b" },
  ];

  const activeMetric = metrics.find((m) => m.key === metric)!;

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { value: number; payload: { title: string } }[] }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="glass rounded-lg px-3 py-2 text-xs max-w-[200px]">
        <p className="text-surface-300 truncate mb-1">{payload[0].payload.title}</p>
        <p className="font-semibold text-white">
          {metric === "engagement" ? `${payload[0].value}%` : formatNumber(payload[0].value)}
        </p>
      </div>
    );
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h3 className="text-base font-semibold text-white">Performance Over Time</h3>
        <div className="flex gap-1 bg-surface-800/50 rounded-lg p-1">
          {metrics.map((m) => (
            <button
              key={m.key}
              onClick={() => setMetric(m.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                metric === m.key ? "bg-surface-700 text-white" : "text-surface-400 hover:text-surface-300"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          {metric === "engagement" ? (
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey={metric} fill={activeMetric.color} radius={[4, 4, 0, 0]} opacity={0.8} />
            </BarChart>
          ) : (
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id={`gradient-${metric}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={activeMetric.color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={activeMetric.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey={metric}
                stroke={activeMetric.color}
                fill={`url(#gradient-${metric})`}
                strokeWidth={2}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
