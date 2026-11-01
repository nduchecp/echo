import React from "react";
import Link from "next/link";
import {
  YellowSquiggle,
  YellowAsterisk,
  YellowCurvedArrow,
  XIcon,
  InstagramIcon,
  LinkedInIcon,
} from "./Icons";

export default function Hero() {
  return (
    <div className="hero-grid text-white text-center pt-20 md:pt-28 pb-0 relative overflow-hidden">
      {/* Three yellow hand-drawn inline SVG doodles */}
      <div className="absolute left-[5%] top-20 md:top-24 hidden sm:block pointer-events-none select-none">
        <YellowSquiggle className="w-16 md:w-20 h-auto" />
      </div>

      <div className="absolute left-[18%] top-52 md:top-60 hidden md:block pointer-events-none select-none">
        <YellowAsterisk className="w-10 md:w-12 h-auto" />
      </div>

      <div className="absolute right-[6%] top-20 md:top-28 hidden sm:block pointer-events-none select-none">
        <YellowCurvedArrow className="w-24 md:w-32 h-auto" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Centered White Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.12] max-w-4xl mx-auto mb-6">
          One unified platform. <br className="hidden sm:inline" />
          AI-driven success.
        </h1>

        {/* Lead Paragraph */}
        <p className="max-w-2xl mx-auto text-[#c9cad6] text-base md:text-lg leading-relaxed mb-9">
          Draft once, optimize instantly with artificial intelligence, and publish
          simultaneously to all 9 major social networks. Automate your posts,
          engage with comments, and track growth with one gorgeous dashboard.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm md:text-base font-semibold text-white bg-[#2a2fe0] hover:bg-[#2025bf] transition-all shadow-md"
          >
            <span>Start for free</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <a
            href="#how"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-semibold text-white bg-transparent border border-[#4a4a52] hover:border-white/60 hover:bg-white/5 transition-all"
          >
            <span>▷ Watch demo</span>
          </a>
        </div>

        {/* Dashboard Mockup Card at bottom of Hero */}
        <div
          className="max-w-4xl mx-auto bg-white dark:bg-[#1a1c2e] text-[#14151f] dark:text-white rounded-t-2xl p-4 md:p-6 pb-0 shadow-2xl border border-white/10"
          aria-hidden="true"
        >
          {/* Top Window Dots */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-3 text-xs text-[#5f6378] dark:text-[#a4a8c4] font-medium hidden sm:inline">
              echo.app/dashboard
            </span>
          </div>

          {/* Grid of Mockup Content */}
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-4 text-left">
            {/* Left Box: Active Publishing Feed */}
            <div className="bg-[#f3f4ff] dark:bg-[#14162a] rounded-xl p-4 sm:p-5 flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5f6378] dark:text-[#a4a8c4]">
                    Queued Posts
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#2a2fe0]/10 text-[#2a2fe0] dark:text-[#6366f1]">
                    9 channels ready
                  </span>
                </div>

                {/* Feed item 1 */}
                <div className="bg-white dark:bg-[#1a1c2e] p-3.5 rounded-lg border border-[#e6e8f5] dark:border-[#2a2d48] mb-3 flex items-start gap-3 shadow-xs">
                  <div className="w-7 h-7 rounded-md bg-[#111111] text-white flex items-center justify-center shrink-0">
                    <XIcon className="w-3.5 h-3.5 fill-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="h-2.5 bg-[#e6e8f5] dark:bg-[#2a2d48] rounded-full w-4/5 mb-1.5" />
                    <div className="h-2 bg-[#e6e8f5] dark:bg-[#2a2d48] rounded-full w-2/5" />
                  </div>
                </div>

                {/* Feed item 2 */}
                <div className="bg-white dark:bg-[#1a1c2e] p-3.5 rounded-lg border border-[#e6e8f5] dark:border-[#2a2d48] flex items-start gap-3 shadow-xs">
                  <div className="w-7 h-7 rounded-md bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="h-2.5 bg-[#e6e8f5] dark:bg-[#2a2d48] rounded-full w-3/4 mb-1.5" />
                    <div className="h-2 bg-[#e6e8f5] dark:bg-[#2a2d48] rounded-full w-1/3" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 text-xs text-[#5f6378] dark:text-[#a4a8c4] border-t border-[#e6e8f5] dark:border-[#2a2d48]">
                <span>Automated queue active</span>
                <span className="text-[#2a2fe0] dark:text-[#6366f1] font-medium">
                  Next slot: 15:45
                </span>
              </div>
            </div>

            {/* Right Box: Performance & Bar Chart */}
            <div className="bg-[#f3f4ff] dark:bg-[#14162a] rounded-xl p-4 sm:p-5 flex flex-col justify-between min-h-[220px]">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5f6378] dark:text-[#a4a8c4]">
                  Audience Growth
                </span>

                {/* Bar Graph */}
                <div className="flex items-end gap-2.5 h-28 mt-3 mb-4">
                  <div className="flex-1 bg-[#2a2fe0]/30 rounded-t-sm h-[30%]" />
                  <div className="flex-1 bg-[#2a2fe0]/45 rounded-t-sm h-[48%]" />
                  <div className="flex-1 bg-[#2a2fe0]/60 rounded-t-sm h-[42%]" />
                  <div className="flex-1 bg-[#2a2fe0]/75 rounded-t-sm h-[65%]" />
                  <div className="flex-1 bg-[#2a2fe0]/85 rounded-t-sm h-[58%]" />
                  <div className="flex-1 bg-[#2a2fe0] rounded-t-sm h-[95%]" />
                </div>
              </div>

              {/* Stats Footer */}
              <div className="flex justify-between items-center text-xs text-[#5f6378] dark:text-[#a4a8c4] pt-2 border-t border-[#e6e8f5] dark:border-[#2a2d48]">
                <div>
                  <span className="block text-[11px]">Followers</span>
                  <b className="text-sm font-bold text-[#14151f] dark:text-white">
                    +4,821
                  </b>
                </div>
                <div className="text-right">
                  <span className="block text-[11px]">Engagement</span>
                  <b className="text-sm font-bold text-[#14151f] dark:text-white">
                    8.4%
                  </b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
