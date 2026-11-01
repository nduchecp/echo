"use client";

import { UserButton } from "@clerk/nextjs";
import { ThemeToggle } from "@/components/theme-toggle";
import { PlusCircle, Menu, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onMenuOpen?: () => void;
}

export const Topbar = ({ onMenuOpen }: TopbarProps) => {
  const pathname = usePathname();

  const getBreadcrumb = () => {
    if (pathname.startsWith("/compose")) return { title: "Compose", href: "/compose" };
    if (pathname.startsWith("/calendar")) return { title: "Calendar", href: "/calendar" };
    if (pathname.startsWith("/accounts")) return { title: "Connected Accounts", href: "/accounts" };
    if (pathname.startsWith("/auto-reply")) return { title: "Auto-Reply", href: "/auto-reply" };
    if (pathname.startsWith("/settings")) return { title: "Settings", href: "/settings" };
    return { title: "Overview", href: "/dashboard" };
  };

  const current = getBreadcrumb();

  return (
    <div className="flex items-center px-6 h-16 bg-transparent sticky top-0 z-40">
      <div className="flex w-full items-center gap-3">
        {/* Hamburger — visible only on mobile/tablet */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden h-9 w-9 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 shrink-0"
          onClick={onMenuOpen}
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Spacer pushes right-side items to the end */}
        <div className="flex-1" />

        {/* Right side actions matching the screenshot */}
        <div className="flex items-center gap-3">
          <Link
            href="/compose"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white rounded-full px-3.5 py-1.5 shadow-sm transition-all duration-150 hover:opacity-95"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>New Post</span>
          </Link>
          <div className="bg-white rounded-full border border-zinc-200/80 shadow-2xs">
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-center">
            <UserButton />
          </div>
        </div>
      </div>
    </div>
  );
};
