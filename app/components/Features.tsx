import React from "react";
import { FEATURES } from "../data";
import {
  MultiPublishIcon,
  SmartScheduleIcon,
  AiAssistantIcon,
  AutoReplyIcon,
  MediaLibraryIcon,
  AnalyticsIcon,
} from "./Icons";

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  layers: MultiPublishIcon,
  "calendar-clock": SmartScheduleIcon,
  sparkles: AiAssistantIcon,
  "bot-message": AutoReplyIcon,
  "folder-media": MediaLibraryIcon,
  "analytics-graph": AnalyticsIcon,
};

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-[#f3f4ff] dark:bg-[#14162a]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header - Clean, authoritative SaaS design without AI sparkles */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#2a2fe0] dark:text-[#6366f1] mb-3">
            Core capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14151f] dark:text-white leading-tight">
            Engineered to automate your brand growth
          </h2>
          <p className="mt-4 text-[#5f6378] dark:text-[#a4a8c4] text-base leading-relaxed">
            Everything you need to craft high-impact social content, schedule
            automatically at prime times, and auto-engage your community.
          </p>
        </div>

        {/* 3x2 Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const IconComponent = ICON_MAP[feature.icon] || MultiPublishIcon;
            return (
              <div
                key={feature.id}
                className="bg-white dark:bg-[#1a1c2e] border border-[#e6e8f5] dark:border-[#2a2d48] rounded-2xl p-8 hover:shadow-md transition-shadow group flex flex-col justify-between"
              >
                <div>
                  {/* Huge Icon in Soft Rounded Square */}
                  <div className="w-14 h-14 rounded-xl bg-[#f3f4ff] dark:bg-[#14162a] border border-[#e6e8f5] dark:border-[#2a2d48] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-8 h-8 text-[#2a2fe0] dark:text-[#6366f1]" />
                  </div>

                  <h3 className="text-lg font-bold text-[#14151f] dark:text-white mb-2.5">
                    {feature.title}
                  </h3>

                  <p className="text-[#5f6378] dark:text-[#a4a8c4] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
