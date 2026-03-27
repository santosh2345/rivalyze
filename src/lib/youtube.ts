import { ChannelInfo, VideoItem, VideoMetrics } from "./types";

const API_KEY = process.env.YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

function extractChannelIdentifier(input: string): { type: "id" | "handle" | "customUrl"; value: string } {
  const trimmed = input.trim();

  const channelIdMatch = trimmed.match(/(?:youtube\.com\/channel\/)([a-zA-Z0-9_-]{24})/);
  if (channelIdMatch) return { type: "id", value: channelIdMatch[1] };

  const handleMatch = trimmed.match(/(?:youtube\.com\/)@([a-zA-Z0-9_.-]+)/);
  if (handleMatch) return { type: "handle", value: handleMatch[1] };

  const customUrlMatch = trimmed.match(/(?:youtube\.com\/c\/)([a-zA-Z0-9_.-]+)/);
  if (customUrlMatch) return { type: "customUrl", value: customUrlMatch[1] };

  const userMatch = trimmed.match(/(?:youtube\.com\/user\/)([a-zA-Z0-9_.-]+)/);
  if (userMatch) return { type: "customUrl", value: userMatch[1] };

  if (trimmed.startsWith("@")) return { type: "handle", value: trimmed.slice(1) };

  if (/^UC[a-zA-Z0-9_-]{22}$/.test(trimmed)) return { type: "id", value: trimmed };

  return { type: "handle", value: trimmed };
}

async function fetchApi(endpoint: string, params: Record<string, string>) {
  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.set("key", API_KEY!);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), { next: { revalidate: 300 } });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error?.error?.message || `YouTube API error: ${res.status}`);
  }
  return res.json();
}

export async function resolveChannelId(input: string): Promise<string> {
  const identifier = extractChannelIdentifier(input);

  if (identifier.type === "id") return identifier.value;

  if (identifier.type === "handle") {
    const data = await fetchApi("search", {
      part: "snippet",
      q: `@${identifier.value}`,
      type: "channel",
      maxResults: "1",
    });
    if (!data.items?.length) throw new Error("Channel not found");
    return data.items[0].snippet.channelId;
  }

  const data = await fetchApi("search", {
    part: "snippet",
    q: identifier.value,
    type: "channel",
    maxResults: "1",
  });
  if (!data.items?.length) throw new Error("Channel not found");
  return data.items[0].snippet.channelId;
}

export async function getChannelInfo(channelId: string): Promise<ChannelInfo> {
  const data = await fetchApi("channels", {
    part: "snippet,statistics,brandingSettings",
    id: channelId,
  });

  if (!data.items?.length) throw new Error("Channel not found");

  const channel = data.items[0];
  return {
    id: channel.id,
    title: channel.snippet.title,
    description: channel.snippet.description,
    thumbnail: channel.snippet.thumbnails?.high?.url || channel.snippet.thumbnails?.default?.url,
    banner: channel.brandingSettings?.image?.bannerExternalUrl || "",
    subscriberCount: parseInt(channel.statistics.subscriberCount || "0"),
    videoCount: parseInt(channel.statistics.videoCount || "0"),
    viewCount: parseInt(channel.statistics.viewCount || "0"),
    customUrl: channel.snippet.customUrl || "",
    publishedAt: channel.snippet.publishedAt,
  };
}

export async function getChannelVideos(channelId: string, maxResults: number = 50): Promise<VideoItem[]> {
  const searchData = await fetchApi("search", {
    part: "snippet",
    channelId,
    order: "date",
    type: "video",
    maxResults: String(maxResults),
  });

  if (!searchData.items?.length) return [];

  const videoIds = searchData.items.map((item: { id: { videoId: string } }) => item.id.videoId).join(",");

  const videosData = await fetchApi("videos", {
    part: "snippet,statistics,contentDetails",
    id: videoIds,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return videosData.items.map((video: any) => ({
    id: video.id,
    title: video.snippet.title,
    description: video.snippet.description,
    thumbnail:
      video.snippet.thumbnails?.maxres?.url ||
      video.snippet.thumbnails?.high?.url ||
      video.snippet.thumbnails?.medium?.url,
    publishedAt: video.snippet.publishedAt,
    viewCount: parseInt(video.statistics.viewCount || "0"),
    likeCount: parseInt(video.statistics.likeCount || "0"),
    commentCount: parseInt(video.statistics.commentCount || "0"),
    duration: video.contentDetails.duration,
    tags: video.snippet.tags || [],
  }));
}

export function calculateMetrics(videos: VideoItem[]): VideoMetrics {
  if (!videos.length) {
    return {
      totalViews: 0,
      totalLikes: 0,
      totalComments: 0,
      avgViews: 0,
      avgLikes: 0,
      avgComments: 0,
      avgEngagementRate: 0,
      topPerformer: null,
      uploadFrequency: 0,
    };
  }

  const totalViews = videos.reduce((sum, v) => sum + v.viewCount, 0);
  const totalLikes = videos.reduce((sum, v) => sum + v.likeCount, 0);
  const totalComments = videos.reduce((sum, v) => sum + v.commentCount, 0);
  const count = videos.length;

  const engagementRates = videos.map((v) =>
    v.viewCount > 0 ? ((v.likeCount + v.commentCount) / v.viewCount) * 100 : 0
  );

  const topPerformer = videos.reduce((top, v) => (v.viewCount > (top?.viewCount || 0) ? v : top), videos[0]);

  const dates = videos.map((v) => new Date(v.publishedAt).getTime()).sort((a, b) => a - b);
  const daySpan = dates.length > 1 ? (dates[dates.length - 1] - dates[0]) / (1000 * 60 * 60 * 24) : 30;
  const uploadFrequency = daySpan > 0 ? count / (daySpan / 7) : count;

  return {
    totalViews,
    totalLikes,
    totalComments,
    avgViews: Math.round(totalViews / count),
    avgLikes: Math.round(totalLikes / count),
    avgComments: Math.round(totalComments / count),
    avgEngagementRate: engagementRates.reduce((sum, r) => sum + r, 0) / count,
    topPerformer,
    uploadFrequency: Math.round(uploadFrequency * 10) / 10,
  };
}

export function parseDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "0:00";
  const hours = parseInt(match[1] || "0");
  const minutes = parseInt(match[2] || "0");
  const seconds = parseInt(match[3] || "0");
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
