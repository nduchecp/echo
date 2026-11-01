"use client";

import * as React from "react";
import Link from "next/link";
import { useAuth, UserButton } from "@clerk/nextjs";
import { NAV_LINKS } from "../data";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { isSignedIn, isLoaded } = useAuth();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        isScrolled
          ? "bg-white/95 dark:bg-[#0f1017]/95 backdrop-blur-md shadow-sm border-[#e6e8f5] dark:border-[#2a2d48]"
          : "bg-white dark:bg-[#0f1017] border-[#e6e8f5] dark:border-[#2a2d48]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          href="#top"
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

        {/* Desktop Nav Links */}
        <nav
          className="hidden md:flex items-center gap-8 text-[14.5px] font-medium text-[#5f6378] dark:text-[#a4a8c4]"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-[#2a2fe0] dark:hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA & Auth Connections */}
        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            aria-label="Search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6378] dark:text-[#a4a8c4] hover:bg-[#f3f4ff] dark:hover:bg-[#14162a] transition-colors"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {isLoaded && isSignedIn ? (
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-[#2a2fe0] hover:bg-[#2025bf] transition-all shadow-sm"
              >
                <span>Dashboard</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <UserButton />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/sign-in"
                className="text-sm font-semibold text-[#5f6378] dark:text-[#a4a8c4] hover:text-[#14151f] dark:hover:text-white px-3 py-2 transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-[#2a2fe0] hover:bg-[#2025bf] transition-all shadow-sm"
              >
                <span>Get started</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#14151f] dark:text-white hover:bg-[#f3f4ff] dark:hover:bg-[#14162a] transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e6e8f5] dark:border-[#2a2d48] bg-white dark:bg-[#0f1017] px-6 py-5 shadow-lg">
          <nav className="flex flex-col gap-4 text-base font-medium text-[#14151f] dark:text-white">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#5f6378] dark:text-[#a4a8c4] hover:text-[#2a2fe0] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#e6e8f5] dark:border-[#2a2d48] flex flex-col gap-3">
              {isSignedIn ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white bg-[#2a2fe0] hover:bg-[#2025bf] transition-all text-center"
                >
                  <span>Go to Dashboard</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-center text-sm font-semibold text-[#5f6378] dark:text-[#a4a8c4]"
                  >
                    Sign in to your account
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white bg-[#2a2fe0] hover:bg-[#2025bf] transition-all text-center"
                  >
                    <span>Get started free</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
