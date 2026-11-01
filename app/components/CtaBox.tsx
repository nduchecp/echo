import React from "react";
import Link from "next/link";

export default function CtaBox() {
  return (
    <section className="py-20 md:py-28 bg-white dark:bg-[#0f1017]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-[#2a2fe0] text-white rounded-3xl p-10 sm:p-14 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />

          <div className="max-w-xl text-center lg:text-left relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Ready to take control of your social presence?
            </h2>
            <p className="mt-4 text-[#d8d9ff] text-base md:text-lg leading-relaxed">
              Connect your 9 favorite platforms today, draft automated content,
              and enjoy hassle-free posting. Join hundreds of growing social
              leaders.
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold text-[#2a2fe0] bg-white hover:bg-white/95 transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Get started free</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
