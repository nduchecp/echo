"use client";

import * as React from "react";
import Link from "next/link";
import { PRICING_PLANS } from "../data";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = React.useState(false);

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#f3f4ff] dark:bg-[#14162a]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#2a2fe0] dark:text-[#6366f1] mb-3">
            Pricing plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14151f] dark:text-white leading-tight">
            Transparent pricing for any scale
          </h2>
        </div>

        {/* Monthly / Annually Toggle */}
        <div className="flex justify-center mb-14">
          <div
            className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#1a1c2e] border border-[#e6e8f5] dark:border-[#2a2d48] shadow-xs"
            role="group"
            aria-label="Billing frequency toggle"
          >
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`rounded-full px-5 py-2 text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                !isAnnual
                  ? "bg-[#2a2fe0] text-white shadow-xs"
                  : "text-[#5f6378] dark:text-[#a4a8c4] hover:text-[#14151f] dark:hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`rounded-full px-5 py-2 text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                isAnnual
                  ? "bg-[#2a2fe0] text-white shadow-xs"
                  : "text-[#5f6378] dark:text-[#a4a8c4] hover:text-[#14151f] dark:hover:text-white"
              }`}
            >
              Annually · save 20%
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const isPopular = plan.isPopular;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-8 flex flex-col justify-between transition-all relative ${
                  isPopular
                    ? "bg-[#18181b] text-white border-2 border-[#2a2fe0] shadow-xl lg:-translate-y-2"
                    : "bg-white dark:bg-[#1a1c2e] text-[#14151f] dark:text-white border border-[#e6e8f5] dark:border-[#2a2d48] shadow-sm"
                }`}
              >
                {/* Most Popular Badge */}
                {isPopular && (
                  <span className="absolute -top-3 right-6 bg-[#2a2fe0] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                    Most popular
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold mb-1.5">{plan.name}</h3>
                  <p
                    className={`text-xs mb-6 ${
                      isPopular
                        ? "text-[#c9cad6]"
                        : "text-[#5f6378] dark:text-[#a4a8c4]"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  {/* Price Display */}
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                      ${price}
                    </span>
                    <span
                      className={`text-sm ${
                        isPopular
                          ? "text-[#c9cad6]"
                          : "text-[#5f6378] dark:text-[#a4a8c4]"
                      }`}
                    >
                      /mo
                    </span>
                  </div>

                  {/* Divider */}
                  <div
                    className={`h-px w-full mb-6 ${
                      isPopular
                        ? "bg-white/10"
                        : "bg-[#e6e8f5] dark:bg-[#2a2d48]"
                    }`}
                  />

                  {/* Feature List */}
                  <ul className="space-y-3.5 mb-8 text-sm">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span
                          className={`font-bold text-sm shrink-0 ${
                            isPopular ? "text-[#ffd21f]" : "text-[#2a2fe0]"
                          }`}
                        >
                          ✓
                        </span>
                        <span
                          className={
                            isPopular
                              ? "text-white/90"
                              : "text-[#14151f] dark:text-white/90"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Link
                  href={plan.ctaHref}
                  className={`w-full py-3 px-6 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all ${
                    isPopular
                      ? "bg-white text-[#2a2fe0] hover:bg-white/90 shadow-md"
                      : "bg-transparent text-[#14151f] dark:text-white border border-[#e6e8f5] dark:border-[#2a2d48] hover:border-[#2a2fe0] hover:text-[#2a2fe0]"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
