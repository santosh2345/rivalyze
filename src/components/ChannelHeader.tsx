"use client";

import { ChannelInfo } from "@/lib/types";
import { formatNumber } from "@/lib/format";
import { Users, Eye, Video, ExternalLink } from "lucide-react";
import Image from "next/image";

interface Props {
  channel: ChannelInfo;
}

export default function ChannelHeader({ channel }: Props) {
  const stats = [
    { icon: Users, label: "Subscribers", value: formatNumber(channel.subscriberCount) },
    { icon: Eye, label: "Total Views", value: formatNumber(channel.viewCount) },
    { icon: Video, label: "Videos", value: formatNumber(channel.videoCount) },
  ];

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {channel.banner && (
        <div className="h-32 sm:h-40 relative overflow-hidden">
          <Image src={channel.banner + "=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj"} alt="" fill className="object-cover" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-900/90 to-transparent" />
        </div>
      )}
      <div className={`px-6 pb-6 ${channel.banner ? "-mt-12 relative" : "pt-6"}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
          <Image
            src={channel.thumbnail}
            alt={channel.title}
            width={80}
            height={80}
            className="rounded-full border-4 border-surface-900 shadow-xl"
            unoptimized
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-white truncate">{channel.title}</h2>
              <a
                href={`https://youtube.com/${channel.customUrl || `channel/${channel.id}`}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-surface-400 hover:text-brand-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            {channel.customUrl && <p className="text-sm text-surface-400 mt-0.5">{channel.customUrl}</p>}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-light rounded-xl px-4 py-3 text-center">
              <stat.icon className="w-4 h-4 text-brand-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">{stat.value}</p>
              <p className="text-xs text-surface-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
