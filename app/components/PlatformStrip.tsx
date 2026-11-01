import React from "react";
import {
  XIcon,
  InstagramIcon,
  LinkedInIcon,
  ThreadsIcon,
  FacebookIcon,
  TikTokIcon,
  YouTubeIcon,
  PinterestIcon,
} from "./Icons";

const PLATFORMS_DATA = [
  { name: "Twitter / X", color: "#111111", icon: XIcon },
  { name: "Instagram", color: "#E1306C", icon: InstagramIcon },
  { name: "LinkedIn", color: "#0A66C2", icon: LinkedInIcon },
  { name: "Threads", color: "#111111", icon: ThreadsIcon },
  { name: "Facebook", color: "#1877F2", icon: FacebookIcon },
  { name: "TikTok", color: "#000000", icon: TikTokIcon },
  { name: "YouTube", color: "#FF0000", icon: YouTubeIcon },
  { name: "Pinterest", color: "#E60023", icon: PinterestIcon },
];

export default function PlatformStrip() {
  return (
    <div className="py-10 border-b border-[#e6e8f5] dark:border-[#2a2d48] bg-white dark:bg-[#0f1017] overflow-hidden text-center">
      <small className="block text-xs uppercase tracking-wider font-semibold text-[#5f6378] dark:text-[#a4a8c4] mb-6">
        Works with all your favorite platforms
      </small>

      <div className="w-full flex overflow-hidden">
        <div className="animate-marquee-scroll flex items-center gap-10 md:gap-14 font-semibold text-sm text-[#14151f] dark:text-[#f2f3fb]">
          {/* Double map for seamless infinite scrolling loop */}
          {[...PLATFORMS_DATA, ...PLATFORMS_DATA].map((p, idx) => {
            const IconComponent = p.icon;
            return (
              <span
                key={`${p.name}-${idx}`}
                className="flex items-center gap-2.5 shrink-0 px-3 py-1.5 rounded-lg hover:bg-[#f3f4ff] dark:hover:bg-[#14162a] transition-colors cursor-default"
              >
                <span
                  className="w-7 h-7 rounded-md flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: p.color }}
                >
                  <IconComponent className="w-4 h-4 fill-current text-white" />
                </span>
                <span>{p.name}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
