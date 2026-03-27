"use client";

import { VideoItem } from "@/lib/types";
import { formatNumber, formatDate, formatEngagement } from "@/lib/format";
import { parseDuration } from "@/lib/youtube";
import { Eye, ThumbsUp, MessageCircle, TrendingUp, ExternalLink } from "lucide-react";
import Image from "next/image";

interface Props {
  video: VideoItem;
  rank: number;
  avgViews: number;
}

export default function VideoCard({ video, rank, avgViews }: Props) {
  const performanceRatio = avgViews > 0 ? video.viewCount / avgViews : 1;
  const isViral = performanceRatio >= 2;
  const isAboveAvg = performanceRatio >= 1.2;
  const isBelowAvg = performanceRatio < 0.5;

  const trendBadge = isViral
    ? { label: "Viral", className: "bg-rose-500/20 text-rose-300 border-rose-500/30" }
    : isAboveAvg
    ? { label: "Above Avg", className: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" }
    : isBelowAvg
    ? { label: "Below Avg", className: "bg-surface-500/20 text-surface-400 border-surface-500/30" }
    : null;

  return (
    <a
      href={`https://youtube.com/watch?v=${video.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="glass rounded-xl overflow-hidden group hover:border-surface-600/50 transition-all duration-200"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-xs font-medium text-white">
          {parseDuration(video.duration)}
        </div>
        {rank <= 3 && (
          <div className="absolute top-2 left-2 w-7 h-7 rounded-full gradient-brand flex items-center justify-center text-xs font-bold text-white shadow-lg">
            #{rank}
          </div>
        )}
        {trendBadge && (
          <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${trendBadge.className}`}>
            {trendBadge.label}
          </div>
        )}
        <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="w-4 h-4 text-white/80" />
        </div>
      </div>
      <div className="p-4">
        <h4 className="text-sm font-medium text-white line-clamp-2 leading-snug mb-3 group-hover:text-brand-300 transition-colors">
          {video.title}
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 text-xs text-surface-400">
            <Eye className="w-3 h-3" />
            <span>{formatNumber(video.viewCount)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-surface-400">
            <ThumbsUp className="w-3 h-3" />
            <span>{formatNumber(video.likeCount)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-surface-400">
            <MessageCircle className="w-3 h-3" />
            <span>{formatNumber(video.commentCount)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-surface-400">
            <TrendingUp className="w-3 h-3" />
            <span>{formatEngagement(video.viewCount, video.likeCount, video.commentCount)}</span>
          </div>
        </div>
        <p className="text-[11px] text-surface-500 mt-3">{formatDate(video.publishedAt)}</p>
      </div>
    </a>
  );
}
