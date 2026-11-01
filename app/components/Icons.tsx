import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

export function SocialFlowLogo({ className = "w-7 h-7 text-white" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}

/* ---------------- Official Social App Logos ---------------- */
export function XIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="X">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-label="Instagram">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="LinkedIn">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0-.01-3.24 1.62 1.62 0 0 0 .01 3.24M7.86 18.5V10.1H5.06v8.4h2.8z" />
    </svg>
  );
}

export function ThreadsIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="Threads">
      <path d="M12.186 24c-3.59 0-6.425-.97-8.43-2.883C1.65 19.102.6 16.347.6 12.915.6 9.42 1.666 6.64 3.77 4.65 5.82 2.71 8.71 1.7 12.36 1.7c3.67 0 6.55.99 8.57 2.94 1.99 1.92 3.01 4.67 3.03 8.16h-3.66c-.02-2.39-.67-4.22-1.92-5.46-1.29-1.28-3.32-1.93-6.02-1.93-2.6 0-4.63.69-6.04 2.05-1.46 1.41-2.2 3.44-2.2 6.03 0 2.55.73 4.57 2.16 6 1.39 1.39 3.4 2.09 5.98 2.09 3.05 0 5.34-.99 6.8-2.95l2.67 2.37C19.86 23.01 16.51 24 12.186 24z" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="Facebook">
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.704 0-1.248.096-1.631.288-.383.192-.613.43-.69.714-.077.284-.116.66-.116 1.13v1.85h3.913l-.538 3.667h-3.375v7.98h-4.643z" />
    </svg>
  );
}

export function TikTokIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="TikTok">
      <path d="M12.525.02c1.31 0 2.6.43 3.66 1.22 1.16.86 1.94 2.1 2.21 3.5.42.06.84.09 1.26.09v3.7c-.52-.02-1.04-.08-1.55-.18-.53-.1-1.04-.26-1.53-.47v8.52c0 2.05-.72 4.02-2.03 5.56-1.31 1.54-3.13 2.45-5.08 2.54-2.07.1-4.1-.64-5.63-2.05-1.53-1.41-2.42-3.38-2.47-5.46-.05-2.08.74-4.09 2.2-5.57 1.47-1.48 3.46-2.31 5.54-2.31.33 0 .67.02 1 .07v3.78c-.3-.08-.62-.12-.94-.12-1.07 0-2.1.43-2.86 1.18-.75.76-1.18 1.78-1.18 2.85s.43 2.09 1.18 2.85c.76.76 1.79 1.18 2.86 1.18 1.07 0 2.1-.42 2.86-1.18.75-.76 1.18-1.78 1.18-2.85V.02h-2.66z" />
    </svg>
  );
}

export function YouTubeIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="YouTube">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function PinterestIcon({ className = "w-5 h-5", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={fill} className={className} aria-label="Pinterest">
      <path d="M12 0a12 12 0 0 0-4.37 23.18c-.06-.99-.1-2.52.02-3.6.11-.99 1.4-5.91 1.4-5.91s-.36-.71-.36-1.77c0-1.66.96-2.9 2.16-2.9 1.02 0 1.51.77 1.51 1.69 0 1.03-.65 2.56-.99 3.99-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.26 3.78-5.51 0-2.88-2.07-4.89-5.03-4.89-3.43 0-5.44 2.57-5.44 5.23 0 1.03.4 2.14.9 2.75.1.12.11.23.08.35-.09.38-.3 1.22-.34 1.39-.06.22-.18.27-.42.16-1.57-.73-2.55-3.03-2.55-4.87 0-3.97 2.89-7.61 8.32-7.61 4.37 0 7.76 3.11 7.76 7.27 0 4.34-2.74 7.84-6.54 7.84-1.28 0-2.48-.66-2.89-1.45l-.79 3c-.28 1.1-.1 2.45-.02 3.41A12 12 0 1 0 12 0z" />
    </svg>
  );
}

/* ---------------- Huge / Large Feature Icons ---------------- */
export function MultiPublishIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

export function SmartScheduleIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <circle cx="12" cy="15" r="2.5" />
      <polyline points="12 14 12 15 13.5 15" />
    </svg>
  );
}

export function AiAssistantIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2l2.1 2.1M6.3 17.7l2.1-2.1m7.2-7.2l2.1-2.1" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}

export function AutoReplyIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <circle cx="9" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="15" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

export function MediaLibraryIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
      <circle cx="14" cy="12" r="2" />
      <path d="m8 16 3.5-3.5 2 2" />
    </svg>
  );
}

export function AnalyticsIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
      <polyline points="3 8 9 3 15 7 21 2" />
    </svg>
  );
}

/* ---------------- How It Works Steps ---------------- */
export function ConnectIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function DraftScheduleIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

export function AutomateGrowIcon({ className = "w-8 h-8 text-[#2a2fe0]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2 5-2" />
      <path d="M12 15v5s3.03-.55 4.5-2c1.63-1.62 2-5 2-5" />
    </svg>
  );
}

/* ---------------- Yellow Doodles for Hero ---------------- */
export function YellowSquiggle({ className = "w-20 h-8 text-[#ffd21f]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 24" fill="none" stroke="#ffd21f" strokeWidth="4" strokeLinecap="round" className={className}>
      <path d="M3 14c8-14 14 8 22-2s14 8 22-2 14 6 20-4" />
    </svg>
  );
}

export function YellowAsterisk({ className = "w-12 h-12 text-[#ffd21f]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" stroke="#ffd21f" strokeWidth="4" strokeLinecap="round" className={className}>
      <path d="M22 3v38M5 12l34 20M39 12L5 32" />
    </svg>
  );
}

export function YellowCurvedArrow({ className = "w-28 h-20 text-[#ffd21f]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 90" fill="none" stroke="#ffd21f" strokeWidth="4" strokeLinecap="round" className={className}>
      <path d="M122 6C100 4 40 20 18 74M18 74l-3-26M18 74l24-10" />
    </svg>
  );
}
