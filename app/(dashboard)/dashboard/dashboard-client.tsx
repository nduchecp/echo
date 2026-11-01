"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatDistanceToNow, format, isPast } from "date-fns";
import { toast } from "sonner";
import {
  Send, CheckCircle2, Check, XCircle, FileText, CalendarClock,
  Users, MessageSquareReply, PenSquare, Calendar,
  ArrowRight, Clock, TrendingUp, Image as ImageIcon,
  LayoutGrid, Trash2, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  ChartContainer, ChartTooltip, ChartTooltipContent,
} from "@/components/ui/chart";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell,
} from "recharts";
import { cn } from "@/lib/utils";
import { PLATFORMS } from "@/lib/social/platforms";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PostTarget {
  id: string;
  platform: string;
  status: string;
  error: string | null;
  publishedAt: Date | null;
}

interface RecentPost {
  id: string;
  content: string;
  mediaUrls: string[];
  status: string;
  scheduledFor: Date | null;
  createdAt: Date;
  updatedAt: Date;
  platforms: string[];
  postTargets: PostTarget[];
}

interface UpcomingPost {
  id: string;
  content: string;
  scheduledFor: Date;
  platforms: string[];
}

interface ChartDataPoint {
  platform: string;
  total: number;
  published: number;
  failed: number;
}

interface DashboardClientProps {
  user: { firstName: string | null; email: string; imageUrl: string | null };
  stats: {
    totalPublished: number;
    scheduled: number;
    connectedAccounts: number;
    autoRepliesActive: number;
  };
  recentPosts: RecentPost[];
  upcomingPosts: UpcomingPost[];
  chartData: ChartDataPoint[];
}

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CFG: Record<string, { label: string; badge: string; icon: React.ElementType }> = {
  DRAFT: { label: "Draft", badge: "bg-zinc-100 text-zinc-600 border-zinc-200", icon: FileText },
  SCHEDULED: { label: "Scheduled", badge: "bg-violet-50 text-violet-700 border-violet-200", icon: CalendarClock },
  PUBLISHED: { label: "Published", badge: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  FAILED: { label: "Failed", badge: "bg-red-50 text-red-700 border-red-200", icon: XCircle },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CFG[status] ?? STATUS_CFG.DRAFT;
  const Icon = cfg.icon;
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold", cfg.badge)}>
      <Icon className="h-2.5 w-2.5" />
      {cfg.label}
    </span>
  );
}

function platformAbbr(platform: string) {
  const map: Record<string, string> = {
    twitter: "TW", instagram: "IG", linkedin: "LI", facebook: "FB",
    youtube: "YT", tiktok: "TK", pinterest: "PT", discord: "DC", slack: "SL",
  };
  return map[platform] ?? platform.slice(0, 2).toUpperCase();
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  label, value, icon: Icon, iconColor, bgColor, trend, href, isCircle,
}: {
  label: string; value: number; icon: React.ElementType;
  iconColor: string; bgColor: string; trend?: string; href?: string; isCircle?: boolean;
}) {
  const content = (
    <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-5 sm:p-6 flex flex-col justify-between hover:shadow-sm hover:border-zinc-300 transition-all group">
      <div className="flex items-center justify-between">
        <p className="text-xs sm:text-sm font-medium text-zinc-500">{label}</p>
        <div className={cn(
          "h-7 w-7 flex items-center justify-center shrink-0 border",
          isCircle ? "rounded-full" : "rounded-lg",
          bgColor
        )}>
          <Icon className={cn("h-3.5 w-3.5", iconColor)} strokeWidth={isCircle ? 2.5 : 2} />
        </div>
      </div>
      <div className="mt-3">
        <p className="text-3xl font-extrabold text-zinc-900 tracking-tight">{value}</p>
        {trend && <p className="text-xs text-zinc-400 mt-1 font-normal">{trend}</p>}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block no-underline">
        {content}
      </Link>
    );
  }

  return content;
}

// ─── Countdown Timer ──────────────────────────────────────────────────────────

function Countdown({ date }: { date: Date }) {
  const [label, setLabel] = useState(() => formatDistanceToNow(new Date(date), { addSuffix: true }));

  useEffect(() => {
    const id = setInterval(() => {
      setLabel(formatDistanceToNow(new Date(date), { addSuffix: true }));
    }, 30_000);
    return () => clearInterval(id);
  }, [date]);

  return <span className="text-violet-600 font-semibold text-xs">{label}</span>;
}

// ─── Recent Posts Table ───────────────────────────────────────────────────────

function RecentPostsTable({
  posts, onDelete, onEdit, onCompose,
}: {
  posts: RecentPost[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onCompose: () => void;
}) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="h-12 w-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-3">
          <FileText className="h-6 w-6 text-zinc-300" />
        </div>
        <p className="text-sm font-semibold text-zinc-500">No posts yet</p>
        <p className="text-xs text-zinc-400 mt-1 mb-4">Create your first post to get started.</p>
        <Button
          size="sm"
          onClick={onCompose}
          className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white rounded-xl shadow-xs text-xs font-semibold gap-1.5 px-4 h-8"
        >
          <PenSquare className="h-3.5 w-3.5" />
          Create First Post
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-100">
            <th className="text-left py-2.5 px-3 text-[11px] font-bold text-zinc-400 uppercase tracking-wider w-10">Media</th>
            <th className="text-left py-2.5 px-3 text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Content</th>
            <th className="text-left py-2.5 px-3 text-[11px] font-bold text-zinc-400 uppercase tracking-wider hidden sm:table-cell">Platforms</th>
            <th className="text-left py-2.5 px-3 text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Status</th>
            <th className="text-left py-2.5 px-3 text-[11px] font-bold text-zinc-400 uppercase tracking-wider hidden md:table-cell">Date</th>
            <th className="w-16" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-50">
          {posts.map((post) => {
            const hasFailed = post.postTargets.some((t) => t.status === "FAILED");
            const effectiveStatus = hasFailed && post.status === "PUBLISHED" ? "FAILED" : post.status;
            const dateToShow = post.scheduledFor
              ? new Date(post.scheduledFor)
              : post.status === "PUBLISHED"
                ? new Date(post.updatedAt)
                : new Date(post.createdAt);

            return (
              <tr key={post.id} className="hover:bg-zinc-50/60 transition-colors group">
                {/* Thumbnail */}
                <td className="py-3 px-3">
                  {post.mediaUrls?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.mediaUrls[0]} alt="" className="h-9 w-9 rounded-lg object-cover border border-zinc-100" />
                  ) : (
                    <div className="h-9 w-9 rounded-lg bg-zinc-100 flex items-center justify-center">
                      <ImageIcon className="h-4 w-4 text-zinc-300" />
                    </div>
                  )}
                </td>
                {/* Content */}
                <td className="py-3 px-3 max-w-[200px]">
                  <p
                    onClick={() => onEdit(post.id)}
                    className="text-xs text-zinc-700 line-clamp-2 leading-relaxed cursor-pointer hover:text-indigo-600 transition-colors"
                  >
                    {post.content}
                  </p>
                </td>
                {/* Platforms */}
                <td className="py-3 px-3 hidden sm:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {post.platforms.slice(0, 3).map((p) => {
                      const cfg = PLATFORMS[p];
                      return (
                        <span key={p}
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded-full border"
                          style={{ background: (cfg?.color ?? "#888") + "15", borderColor: (cfg?.color ?? "#888") + "40", color: cfg?.color ?? "#888" }}
                        >
                          {platformAbbr(p)}
                        </span>
                      );
                    })}
                    {post.platforms.length > 3 && (
                      <span className="text-[9px] text-zinc-400 font-semibold">+{post.platforms.length - 3}</span>
                    )}
                  </div>
                </td>
                {/* Status */}
                <td className="py-3 px-3">
                  <StatusBadge status={effectiveStatus} />
                </td>
                {/* Date */}
                <td className="py-3 px-3 hidden md:table-cell">
                  <span className="text-[11px] text-zinc-400 font-medium whitespace-nowrap">
                    {format(dateToShow, "MMM d, yyyy")}
                  </span>
                </td>
                {/* Actions: Edit & Delete */}
                <td className="py-3 px-2">
                  <div className="flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(post.id)}
                      className="h-7 w-7 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                      title="Edit Post"
                    >
                      <PenSquare className="h-3.5 w-3.5" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger
                        render={
                          <Button variant="ghost" size="icon"
                            className="h-7 w-7 text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-all">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        }
                      />
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete post?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete the post{post.status === "SCHEDULED" ? " and cancel the scheduled publish" : ""}. This cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(post.id)} className="bg-red-600 hover:bg-red-700 text-white">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Platform Activity Chart ──────────────────────────────────────────────────

const CHART_CONFIG = {
  published: { label: "Published", color: "#10b981" },
  total: { label: "Total", color: "#8b5cf6" },
  failed: { label: "Failed", color: "#ef4444" },
};

function PlatformChart({ data }: { data: ChartDataPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-48 text-center">
        <TrendingUp className="h-8 w-8 text-zinc-200 mb-2" />
        <p className="text-sm text-zinc-400 font-medium">No activity in the last 30 days</p>
        <p className="text-xs text-zinc-300 mt-1">Start posting to see your platform stats.</p>
      </div>
    );
  }

  const displayData = data.map((d) => ({
    ...d,
    platform: PLATFORMS[d.platform]?.name ?? d.platform,
  }));

  return (
    <ChartContainer config={CHART_CONFIG} className="h-52 w-full">
      <BarChart data={displayData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" vertical={false} />
        <XAxis
          dataKey="platform"
          tick={{ fontSize: 10, fill: "#a1a1aa", fontWeight: 600 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "#a1a1aa" }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="total" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={40} name="Total" />
        <Bar dataKey="published" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} name="Published" />
        <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} name="Failed" />
      </BarChart>
    </ChartContainer>
  );
}

// ─── Upcoming Schedule ────────────────────────────────────────────────────────

function UpcomingSchedule({ posts }: { posts: UpcomingPost[] }) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <CalendarClock className="h-8 w-8 text-zinc-200 mb-2" />
        <p className="text-sm text-zinc-400 font-medium">No upcoming posts</p>
        <p className="text-xs text-zinc-300 mt-1 mb-3">Schedule a post to see it here.</p>
        <Link
          href="/compose"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-full px-3 py-1.5 transition-colors"
        >
          <PenSquare className="h-3 w-3" />
          Schedule a post
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {posts.map((post) => {
        const d = new Date(post.scheduledFor);
        return (
          <Link
            key={post.id}
            href={`/compose?edit=${post.id}`}
            className="flex items-start gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-violet-200 hover:bg-violet-50/30 transition-colors group text-left no-underline block"
          >
            <div className="h-9 w-9 rounded-lg bg-violet-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <CalendarClock className="h-4 w-4 text-violet-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-zinc-700 font-medium line-clamp-1 group-hover:text-violet-700 transition-colors">{post.content}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Countdown date={d} />
                <span className="text-[10px] text-zinc-400">·</span>
                <span className="text-[10px] text-zinc-400">{format(d, "MMM d 'at' h:mm a")}</span>
              </div>
              {post.platforms.length > 0 && (
                <div className="flex gap-1 mt-1.5">
                  {post.platforms.map((p) => {
                    const cfg = PLATFORMS[p];
                    return (
                      <span key={p}
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded-full border"
                        style={{ background: (cfg?.color ?? "#888") + "15", borderColor: (cfg?.color ?? "#888") + "40", color: cfg?.color ?? "#888" }}
                      >
                        {platformAbbr(p)}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

// ─── Main DashboardClient ─────────────────────────────────────────────────────

export function DashboardClient({
  user, stats, recentPosts, upcomingPosts, chartData,
}: DashboardClientProps) {
  const router = useRouter();
  const [posts, setPosts] = useState(recentPosts);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error((await res.json()).error ?? "Failed to delete");
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Post deleted");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const statCards = [
    {
      label: "Total Published",
      value: stats.totalPublished,
      icon: Check,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-50 border-emerald-100/70",
      trend: "All time",
      href: "/calendar",
      isCircle: true,
    },
    {
      label: "Posts Scheduled",
      value: stats.scheduled,
      icon: Calendar,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-50 border-purple-100/70",
      trend: "Upcoming",
      href: "/calendar",
      isCircle: false,
    },
    {
      label: "Auto-Replies Active",
      value: stats.autoRepliesActive,
      icon: MessageSquareReply,
      iconColor: "text-sky-600",
      bgColor: "bg-sky-50 border-sky-100/70",
      trend: "Active rules",
      href: "/auto-reply",
      isCircle: false,
    },
    {
      label: "Connected Accounts",
      value: stats.connectedAccounts,
      icon: Users,
      iconColor: "text-pink-600",
      bgColor: "bg-pink-50 border-pink-100/70",
      trend: "Platforms linked",
      href: "/accounts",
      isCircle: false,
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">

      {/* ── Header matching screenshot ── */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
          Dashboard
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Here's what's happening with your content today.
        </p>
      </div>

      {/* ── Stats Cards: 4 in a row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* ── Main grid: chart (2 cols) + upcoming (1 col) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Platform Activity Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-zinc-900">
                Platform Activity
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Posts per platform — last 30 days
              </p>
            </div>

            {/* Legend matching screenshot */}
            <div className="flex items-center gap-3 text-[11px] font-medium text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#8b5cf6] inline-block shrink-0" />
                Total
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#10b981] inline-block shrink-0" />
                Published
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ef4444] inline-block shrink-0" />
                Failed
              </span>
            </div>
          </div>

          {/* Chart or Empty state */}
          <div className="flex-1 min-h-[220px] flex items-center justify-center">
            {chartData.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-8">
                <TrendingUp className="h-8 w-8 text-zinc-300 stroke-[1.5] mb-2" />
                <p className="text-sm font-semibold text-zinc-500">No activity in the last 30 days</p>
                <p className="text-xs text-zinc-400 mt-1">Start posting to see your platform stats.</p>
              </div>
            ) : (
              <PlatformChart data={chartData} />
            )}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-zinc-900">
                Upcoming Schedule
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Next 5 scheduled posts
              </p>
            </div>

            <Link
              href="/calendar"
              className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1 shrink-0"
            >
              View all →
            </Link>
          </div>

          <div className="flex-1 min-h-[220px] flex items-center justify-center">
            {upcomingPosts.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-8">
                <CalendarClock className="h-8 w-8 text-zinc-300 stroke-[1.5] mb-2" />
                <p className="text-sm font-semibold text-zinc-500">No upcoming posts</p>
                <p className="text-xs text-zinc-400 mt-1">Schedule a post to see it here.</p>
              </div>
            ) : (
              <UpcomingSchedule posts={upcomingPosts} />
            )}
          </div>
        </div>
      </div>

      {/* ── Recent Posts Table ── */}
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xs p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-zinc-900">Recent Posts</h3>
            <p className="text-xs text-zinc-400 mt-0.5">Last 10 posts across all platforms</p>
          </div>
          <Link
            href="/calendar"
            className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1 shrink-0"
          >
            View all →
          </Link>
        </div>
        <div className="min-h-[180px] flex items-center justify-center">
          {posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-8">
              <FileText className="h-8 w-8 text-zinc-300 stroke-[1.5] mb-2" />
              <p className="text-sm font-semibold text-zinc-500">No posts yet</p>
              <p className="text-xs text-zinc-400 mt-1">Create your first post to get started.</p>
            </div>
          ) : (
            <RecentPostsTable
              posts={posts}
              onDelete={handleDelete}
              onEdit={(id) => router.push(`/compose?edit=${id}`)}
              onCompose={() => router.push("/compose")}
            />
          )}
        </div>
      </div>

    </div>
  );
}
