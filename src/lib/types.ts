export interface ChannelInfo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  banner: string;
  subscriberCount: number;
  videoCount: number;
  viewCount: number;
  customUrl: string;
  publishedAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  duration: string;
  tags: string[];
}

export interface VideoMetrics {
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  avgViews: number;
  avgLikes: number;
  avgComments: number;
  avgEngagementRate: number;
  topPerformer: VideoItem | null;
  uploadFrequency: number;
}

export type SortField = "viewCount" | "likeCount" | "commentCount" | "publishedAt" | "engagementRate";
export type SortDirection = "asc" | "desc";
export type TimeRange = "7d" | "30d" | "90d" | "1y" | "all";

export interface FilterState {
  sortField: SortField;
  sortDirection: SortDirection;
  timeRange: TimeRange;
  search: string;
}

export interface AnalysisResult {
  channel: ChannelInfo;
  videos: VideoItem[];
  metrics: VideoMetrics;
}
