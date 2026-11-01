import React from "react";
import { HOW_IT_WORKS } from "../data";
import { ConnectIcon, DraftScheduleIcon, AutomateGrowIcon } from "./Icons";

const STEP_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  "link-chain": ConnectIcon,
  "pencil-sparkle": DraftScheduleIcon,
  "rocket-growth": AutomateGrowIcon,
};

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 md:py-28 bg-white dark:bg-[#0f1017]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#2a2fe0] dark:text-[#6366f1] mb-3">
            How it works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14151f] dark:text-white leading-tight">
            Take off in three simple steps
          </h2>
          <p className="mt-4 text-[#5f6378] dark:text-[#a4a8c4] text-base leading-relaxed">
            Unlock hands-off automation and watch your engagement fly. We build
            the bridges, intelligent systems drive the cars.
          </p>
        </div>

        {/* 3 White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((step) => {
            const IconComponent = STEP_ICON_MAP[step.icon] || ConnectIcon;
            return (
              <div
                key={step.step}
                className="bg-white dark:bg-[#1a1c2e] border border-[#e6e8f5] dark:border-[#2a2d48] rounded-2xl p-8 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Huge Icon in Soft Container */}
                  <div className="w-14 h-14 rounded-xl bg-[#f3f4ff] dark:bg-[#14162a] border border-[#e6e8f5] dark:border-[#2a2d48] flex items-center justify-center mb-6 text-[#2a2fe0] dark:text-[#6366f1]">
                    <IconComponent className="w-8 h-8 text-[#2a2fe0] dark:text-[#6366f1]" />
                  </div>

                  <h3 className="text-lg font-bold text-[#14151f] dark:text-white mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-[#5f6378] dark:text-[#a4a8c4] text-sm leading-relaxed">
                    {step.description}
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
