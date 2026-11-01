import React from "react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-white dark:bg-[#0f1017]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#2a2fe0] dark:text-[#6366f1] mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14151f] dark:text-white leading-tight">
            Loved by creators and brands
          </h2>
          <p className="mt-4 text-[#5f6378] dark:text-[#a4a8c4] text-base leading-relaxed">
            Here is what marketers, developers, and online business owners are
            saying about our social automation engine.
          </p>
        </div>

        {/* Masonry Layout with CSS Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-[#18181b] text-white rounded-2xl p-7 border border-white/10 break-inside-avoid shadow-sm hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5 Orange Stars */}
                <div
                  className="flex items-center gap-1 text-[#ff9a1f] text-base mb-4 tracking-widest"
                  aria-label="5 out of 5 stars"
                >
                  {"★".repeat(item.rating)}
                </div>

                {/* Bold for Topic Label */}
                <h3 className="text-base font-bold text-white mb-2.5">
                  <span className="text-xs font-normal text-[#a4a6b8] mr-1.5">
                    for
                  </span>
                  {item.topic}
                </h3>

                {/* Quote Text */}
                <p className="text-[#d4d5e0] text-sm leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author & Role */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm font-semibold text-white">{item.author}</p>
                <p className="text-xs text-[#a4a6b8] mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
