"use client";

import { useState, useMemo } from "react";
import { VideoItem, FilterState, SortField, TimeRange } from "@/lib/types";
import { exportToCSV } from "@/lib/format";
import { parseDuration } from "@/lib/youtube";
import FilterBar from "./FilterBar";
import VideoCard from "./VideoCard";

interface Props {
  videos: VideoItem[];
  avgViews: number;
  channelName: string;
}

function getTimeRangeDate(range: TimeRange): Date | null {
  const now = new Date();
  switch (range) {
    case "7d": return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    case "30d": return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    case "90d": return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    case "1y": return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
    default: return null;
  }
}

function sortVideos(videos: VideoItem[], field: SortField, direction: "asc" | "desc"): VideoItem[] {
  return [...videos].sort((a, b) => {
    let valA: number, valB: number;
    switch (field) {
      case "viewCount": valA = a.viewCount; valB = b.viewCount; break;
      case "likeCount": valA = a.likeCount; valB = b.likeCount; break;
      case "commentCount": valA = a.commentCount; valB = b.commentCount; break;
      case "publishedAt": valA = new Date(a.publishedAt).getTime(); valB = new Date(b.publishedAt).getTime(); break;
      case "engagementRate":
        valA = a.viewCount > 0 ? (a.likeCount + a.commentCount) / a.viewCount : 0;
        valB = b.viewCount > 0 ? (b.likeCount + b.commentCount) / b.viewCount : 0;
        break;
      default: valA = a.viewCount; valB = b.viewCount;
    }
    return direction === "desc" ? valB - valA : valA - valB;
  });
}

export default function VideoGrid({ videos, avgViews, channelName }: Props) {
  const [filter, setFilter] = useState<FilterState>({
    sortField: "viewCount",
    sortDirection: "desc",
    timeRange: "all",
    search: "",
  });

  const filtered = useMemo(() => {
    let result = [...videos];
    const cutoff = getTimeRangeDate(filter.timeRange);
    if (cutoff) result = result.filter((v) => new Date(v.publishedAt) >= cutoff);
    if (filter.search) {
      const q = filter.search.toLowerCase();
      result = result.filter((v) => v.title.toLowerCase().includes(q));
    }
    return sortVideos(result, filter.sortField, filter.sortDirection);
  }, [videos, filter]);

  const handleExport = () => {
    const data = filtered.map((v) => ({
      Title: v.title,
      Views: v.viewCount,
      Likes: v.likeCount,
      Comments: v.commentCount,
      "Engagement Rate": v.viewCount > 0 ? `${(((v.likeCount + v.commentCount) / v.viewCount) * 100).toFixed(2)}%` : "0%",
      Duration: parseDuration(v.duration),
      Published: new Date(v.publishedAt).toLocaleDateString(),
      URL: `https://youtube.com/watch?v=${v.id}`,
    }));
    exportToCSV(data as unknown as Record<string, string | number>[], `${channelName}-videos`);
  };

  return (
    <div className="space-y-4">
      <FilterBar filter={filter} onChange={setFilter} onExport={handleExport} videoCount={filtered.length} />
      {filtered.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center">
          <p className="text-surface-400">No videos match your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((video, i) => (
            <VideoCard key={video.id} video={video} rank={i + 1} avgViews={avgViews} />
          ))}
        </div>
      )}
    </div>
  );
}
