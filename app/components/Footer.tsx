import React from "react";
import Link from "next/link";
import { FOOTER_COLUMNS } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-[#e6e8f5] dark:border-[#2a2d48] bg-white dark:bg-[#0f1017] pt-16 pb-12 text-sm text-[#5f6378] dark:text-[#a4a8c4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Info (takes 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="#top"
              className="inline-flex items-center gap-2.5 font-bold text-xl tracking-tight text-[#14151f] dark:text-white"
            >
              <span className="w-8 h-8 rounded-lg bg-[#2a2fe0] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 14a4 4 0 0 1 8 0v2a4 4 0 0 0 8 0" />
                  <path d="M4 8a4 4 0 0 1 8 0v2a4 4 0 0 0 8 0" />
                </svg>
              </span>
              <span>Echo</span>
            </Link>

            <p className="text-sm leading-relaxed max-w-sm text-[#5f6378] dark:text-[#a4a8c4]">
              Unified social media management designed to connect, publish,
              auto-reply, and track growth across 9 major platforms with speed
              and reliability.
            </p>
          </div>

          {/* 3 Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-sm text-[#14151f] dark:text-white mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-[#2a2fe0] dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright Line */}
        <div className="mt-14 pt-8 border-t border-[#e6e8f5] dark:border-[#2a2d48] text-center text-xs text-[#5f6378] dark:text-[#a4a8c4]">
          Copyright &copy; {new Date().getFullYear()}{" "}
          <strong className="text-[#14151f] dark:text-white font-semibold">
            Echo AI
          </strong>
          . All rights reserved.
        </div>
      </div>
    </footer>
  );
}
