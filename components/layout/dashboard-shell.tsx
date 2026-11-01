"use client";

import { useState } from "react";
import { SidebarNav } from "./sidebar-nav";
import { MobileSidebar } from "./mobile-sidebar";
import { Topbar } from "./topbar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-zinc-900">
      {/* ── Desktop sidebar (fixed, hidden on mobile) ── */}
      <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:w-64 z-30 border-r border-zinc-200/80 bg-white">
        <SidebarNav />
      </aside>

      {/* ── Mobile slide-over sidebar ── */}
      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* ── Main content area ── */}
      <div className="md:pl-64 flex flex-col min-h-screen">
        <Topbar onMenuOpen={() => setMobileOpen(true)} />
        <main className="flex-1 px-6 sm:px-8 lg:px-10 py-4 sm:py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
