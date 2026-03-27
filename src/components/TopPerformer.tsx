"use client";

import { VideoItem } from "@/lib/types";
import { formatNumber, formatEngagement } from "@/lib/format";
import { parseDuration } from "@/lib/youtube";
import { Crown, Eye, ThumbsUp, MessageCircle, TrendingUp } from "lucide-react";
import Image from "next/image";

interface Props {
  video: VideoItem;
}

export default function TopPerformer({ video }: Props) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="px-6 pt-5 pb-3 flex items-center gap-2">
        <Crown className="w-4 h-4 text-amber-400" />
        <h3 className="text-sm font-semibold text-white">Top Performing Video</h3>
      </div>
      <div className="flex flex-col md:flex-row gap-4 px-6 pb-6">
        <a
          href={`https://youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-full md:w-72 aspect-video rounded-xl overflow-hidden shrink-0 group"
        >
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            unoptimized
          />
          <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-xs font-medium text-white">
            {parseDuration(video.duration)}
          </div>
        </a>
        <div className="flex-1 min-w-0">
          <h4 className="text-base font-semibold text-white line-clamp-2 mb-4">{video.title}</h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Eye, label: "Views", value: formatNumber(video.viewCount), color: "text-blue-400" },
              { icon: ThumbsUp, label: "Likes", value: formatNumber(video.likeCount), color: "text-emerald-400" },
              { icon: MessageCircle, label: "Comments", value: formatNumber(video.commentCount), color: "text-violet-400" },
              { icon: TrendingUp, label: "Engagement", value: formatEngagement(video.viewCount, video.likeCount, video.commentCount), color: "text-amber-400" },
            ].map((stat) => (
              <div key={stat.label} className="glass-light rounded-lg px-3 py-2">
                <div className="flex items-center gap-1.5 mb-1">
                  <stat.icon className={`w-3 h-3 ${stat.color}`} />
                  <span className="text-[11px] text-surface-400">{stat.label}</span>
                </div>
                <p className="text-sm font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
