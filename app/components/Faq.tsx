import React from "react";
import { FAQS } from "../data";

export default function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-[#f3f4ff] dark:bg-[#14162a]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#2a2fe0] dark:text-[#6366f1] mb-3">
            Questions &amp; answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14151f] dark:text-white leading-tight">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-[#5f6378] dark:text-[#a4a8c4] text-base leading-relaxed">
            Got queries? We have answers. Find everything you need to know about
            setting up and automating your post pipeline.
          </p>
        </div>

        {/* Accordion with Semantic <details> and <summary> */}
        <div className="max-w-2xl mx-auto space-y-3.5">
          {FAQS.map((item) => (
            <details
              key={item.id}
              className="group bg-white dark:bg-[#1a1c2e] border border-[#e6e8f5] dark:border-[#2a2d48] rounded-xl px-6 py-1 transition-all open:shadow-xs"
            >
              <summary className="cursor-pointer py-4 font-semibold text-base text-[#14151f] dark:text-white flex items-center justify-between gap-4 select-none hover:text-[#2a2fe0] transition-colors">
                <span>{item.question}</span>
              </summary>
              <div className="pb-5 pt-1 text-[#5f6378] dark:text-[#a4a8c4] text-sm leading-relaxed border-t border-[#e6e8f5]/60 dark:border-[#2a2d48]/60 mt-1">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
