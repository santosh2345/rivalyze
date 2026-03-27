"use client";

import { useState } from "react";
import { AnalysisResult } from "@/lib/types";
import Header from "@/components/Header";
import ChannelInput from "@/components/ChannelInput";
import ChannelHeader from "@/components/ChannelHeader";
import MetricsOverview from "@/components/MetricsOverview";
import PerformanceChart from "@/components/PerformanceChart";
import TopPerformer from "@/components/TopPerformer";
import VideoGrid from "@/components/VideoGrid";
import { BarChart3, TrendingUp, Zap, Shield } from "lucide-react";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (input: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        {!result ? (
          <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4">
            <div className="text-center mb-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-medium mb-6">
                <Zap className="w-3 h-3" />
                YouTube Competitor Intelligence
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                Decode Your{" "}
                <span className="gradient-brand-text">Competitors</span>
              </h1>
              <p className="text-lg text-surface-400 max-w-xl mx-auto">
                Paste any YouTube channel URL and instantly uncover their top-performing content, engagement patterns, and growth metrics.
              </p>
            </div>

            <ChannelInput onAnalyze={handleAnalyze} loading={loading} />

            {error && (
              <div className="mt-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm max-w-md text-center">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 max-w-3xl w-full">
              {[
                {
                  icon: BarChart3,
                  title: "Performance Metrics",
                  desc: "Views, engagement rates, and trending indicators for every video",
                },
                {
                  icon: TrendingUp,
                  title: "Trend Detection",
                  desc: "Spot viral content and identify patterns in competitor strategy",
                },
                {
                  icon: Shield,
                  title: "Export & Share",
                  desc: "Download detailed reports as CSV for your team and stakeholders",
                },
              ].map((feature) => (
                <div key={feature.title} className="glass rounded-xl p-5 text-center">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-xs text-surface-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setResult(null)}
                className="text-sm text-surface-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <span>&larr;</span> New Analysis
              </button>
            </div>

            <ChannelHeader channel={result.channel} />
            <MetricsOverview metrics={result.metrics} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PerformanceChart videos={result.videos} />
              </div>
              <div>
                {result.metrics.topPerformer && (
                  <TopPerformer video={result.metrics.topPerformer} />
                )}
              </div>
            </div>

            <VideoGrid
              videos={result.videos}
              avgViews={result.metrics.avgViews}
              channelName={result.channel.title}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-surface-800/50 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="text-xs text-surface-500">Rivalyze &mdash; YouTube Competitor Intelligence</p>
          <p className="text-xs text-surface-600">Built by VidMetrics</p>
        </div>
      </footer>
    </div>
  );
}
