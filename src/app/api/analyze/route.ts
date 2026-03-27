import { NextRequest, NextResponse } from "next/server";
import { resolveChannelId, getChannelInfo, getChannelVideos, calculateMetrics } from "@/lib/youtube";

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();

    if (!input || typeof input !== "string") {
      return NextResponse.json({ error: "Please provide a valid YouTube channel URL or handle" }, { status: 400 });
    }

    if (!process.env.YOUTUBE_API_KEY) {
      return NextResponse.json({ error: "YouTube API key is not configured" }, { status: 500 });
    }

    const channelId = await resolveChannelId(input);
    const [channel, videos] = await Promise.all([getChannelInfo(channelId), getChannelVideos(channelId, 50)]);
    const metrics = calculateMetrics(videos);

    return NextResponse.json({ channel, videos, metrics });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to analyze channel";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
