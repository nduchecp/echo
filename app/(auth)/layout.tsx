import React from "react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#f3f4ff] dark:bg-[#0f1017] text-[#14151f] dark:text-white">
      {/* Top Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-[#14151f] dark:text-white"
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

        <Link
          href="/"
          className="text-xs md:text-sm font-semibold text-[#5f6378] dark:text-[#a4a8c4] hover:text-[#2a2fe0] dark:hover:text-white transition-colors flex items-center gap-1.5"
        >
          <span>&larr;</span>
          <span>Back to home</span>
        </Link>
      </header>

      {/* Main Centered Auth Component */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md flex justify-center">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-[#5f6378] dark:text-[#a4a8c4]">
        Echo AI &bull; Secure Authentication
      </footer>
    </div>
  );
}
