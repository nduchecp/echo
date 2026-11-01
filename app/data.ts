export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: number;
  icon: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  isPopular?: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

export interface Testimonial {
  id: string;
  topic: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialPlatform {
  name: string;
  color: string;
  iconType: string;
}

export const PLATFORMS: SocialPlatform[] = [
  { name: "Twitter / X", color: "#111111", iconType: "x" },
  { name: "Instagram", color: "#E1306C", iconType: "instagram" },
  { name: "LinkedIn", color: "#0A66C2", iconType: "linkedin" },
  { name: "Threads", color: "#111111", iconType: "threads" },
  { name: "Facebook", color: "#1877F2", iconType: "facebook" },
  { name: "TikTok", color: "#000000", iconType: "tiktok" },
  { name: "YouTube", color: "#FF0000", iconType: "youtube" },
  { name: "Pinterest", color: "#E60023", iconType: "pinterest" },
];

export const FEATURES: Feature[] = [
  {
    id: "multi-platform",
    icon: "layers",
    title: "Multi-platform publishing",
    description:
      "Draft your content once and queue it to publish to all 9 platforms at the same time. Customize captions, schedules, and media per network.",
  },
  {
    id: "smart-scheduling",
    icon: "calendar-clock",
    title: "Smart scheduling",
    description:
      "Our algorithm schedules your posts for the times your followers are most active, so you get more visibility, reach, and interaction.",
  },
  {
    id: "ai-assistant",
    icon: "sparkles",
    title: "AI content assistant",
    description:
      "Write high-quality posts, threads, and viral hashtags instantly, custom-tailored to your company's professional brand voice.",
  },
  {
    id: "auto-reply",
    icon: "bot-message",
    title: "Auto-reply automation",
    description:
      "Answer comments and direct messages instantly with an AI assistant that communicates with your tone and predefined guardrails.",
  },
  {
    id: "media-library",
    icon: "folder-media",
    title: "Media library",
    description:
      "Keep every asset in one organized place. Tag files, manage them, and resize for platform specifications with drag-and-drop tools.",
  },
  {
    id: "analytics",
    icon: "analytics-graph",
    title: "Analytics dashboard",
    description:
      "Track impressions, audience growth, likes, and link clicks across all social channels in one unified, real-time command center.",
  },
];

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: 1,
    icon: "link-chain",
    title: "1. Connect accounts",
    description:
      "Link all your platform profiles through official, secure OAuth integrations in one click without giving away passwords.",
  },
  {
    step: 2,
    icon: "pencil-sparkle",
    title: "2. Draft & schedule",
    description:
      "Generate magnetic posts with AI writing assistance, then assign them to intelligent calendar slots that hit peak attention.",
  },
  {
    step: 3,
    icon: "rocket-growth",
    title: "3. Automate & grow",
    description:
      "Let the smart engine publish on time and auto-respond to community comments while your audience and conversions compound.",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free plan",
    tagline: "For personal accounts and testing",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "3 platform accounts",
      "10 scheduled posts / month",
      "Basic post scheduling",
      "AI assistant (5 drafts / mo)",
    ],
    ctaText: "Get started free",
    ctaHref: "/sign-up",
  },
  {
    id: "pro",
    name: "Pro professional",
    tagline: "For active creators and marketers",
    monthlyPrice: 19,
    annualPrice: 15,
    isPopular: true,
    features: [
      "10 platform accounts",
      "Unlimited scheduled posts",
      "Smart queue optimization",
      "AI writing assistant (unlimited)",
      "Auto-reply AI (50 replies / mo)",
      "Advanced analytics dashboard",
    ],
    ctaText: "Upgrade to Pro",
    ctaHref: "/sign-up",
  },
  {
    id: "business",
    name: "Business enterprise",
    tagline: "For brands and agencies",
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      "30 platform accounts",
      "Unlimited scheduled posts",
      "Multi-user collaboration (3 slots)",
      "Auto-reply AI (unlimited)",
      "Deep custom analytics reports",
      "White-label brand exporting",
      "24/7 priority VIP support",
    ],
    ctaText: "Get Business now",
    ctaHref: "/sign-up",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "workflow",
    topic: "Workflow",
    quote:
      "Echo completely transformed our workflow. The AI generator writes captions that fit our technical brand voice, saving us over 15 hours every week.",
    author: "Sarah Jenkins",
    role: "Social media manager, TechFlow",
    rating: 5,
  },
  {
    id: "auto-reply",
    topic: "Auto-Reply",
    quote:
      "Automating comment responses with AI Auto-Reply doubled our inbound leads on LinkedIn and Instagram in under 3 weeks. An essential growth tool.",
    author: "Marcus Chen",
    role: "Founder, GrowthLab",
    rating: 5,
  },
  {
    id: "ease-of-use",
    topic: "Ease of use",
    quote:
      "Setup took minutes. Connecting accounts and scheduling a week of posts felt simple from day one. Hands down the smoothest SaaS I've adopted this year.",
    author: "Amaka O.",
    role: "Content creator",
    rating: 5,
  },
  {
    id: "multi-platform",
    topic: "Multi-Platform",
    quote:
      "Publishing to TikTok, Threads, and LinkedIn simultaneously with custom formatting gave our team massive leverage. We scaled client throughput by 300%.",
    author: "David Miller",
    role: "Agency Director, ScaleVibe",
    rating: 5,
  },
  {
    id: "analytics",
    topic: "Analytics",
    quote:
      "The consolidated analytics dashboard gave us insights we never had before. Knowing exact peak engagement hours across regions boosted our reach by 140%.",
    author: "Elena Rostova",
    role: "VP of Growth, Horizon Media",
    rating: 5,
  },
  {
    id: "ai-precision",
    topic: "AI Precision",
    quote:
      "Unlike generic chatbot drafts, Echo understands platform nuances, character limits, and audience tone for each network. Our engagement jumped right away.",
    author: "James Kowalski",
    role: "B2B SaaS Founder",
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "platforms",
    question: "Which social media platforms do you support?",
    answer:
      "Twitter / X, Instagram, LinkedIn, Threads, Facebook, TikTok, YouTube, Pinterest, and more, all managed from one unified dashboard.",
  },
  {
    id: "ai-quality",
    question: "How does the AI Content Assistant generate brand-accurate posts?",
    answer:
      "You configure your brand voice, tone guidelines, and key themes once. The assistant uses fine-tuned models to draft posts, threads, hooks, and hashtags that match your brand tone consistently.",
  },
  {
    id: "security",
    question: "Is my account security guaranteed with so many platform links?",
    answer:
      "Yes. Every social channel connects strictly through official OAuth 2.0 flows with granular scoped permissions. We never see or store your platform passwords, and all tokens are encrypted with bank-grade security.",
  },
  {
    id: "auto-reply",
    question: "What is Auto-Reply Automation and does it work on all channels?",
    answer:
      "Auto-Reply uses contextual AI to instantly reply to comments and direct messages using guidelines you control. Availability depends on each platform’s official API developer policies.",
  },
  {
    id: "cancellation",
    question: "Can I cancel my subscription, and is there a trial or refund policy?",
    answer:
      "You can upgrade, downgrade, or cancel anytime from your billing settings. The Free plan allows you to test and explore the product indefinitely without entering a credit card.",
  },
];

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing options", href: "#pricing" },
      { label: "How it works", href: "#how" },
      { label: "Integrations", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#top" },
      { label: "Blog news", href: "#top" },
      { label: "Careers", href: "#top" },
      { label: "Press assets", href: "#top" },
    ],
  },
  {
    title: "Legal & security",
    links: [
      { label: "Privacy policy", href: "#top" },
      { label: "Terms of service", href: "#top" },
      { label: "Security rules", href: "#top" },
      { label: "Contact support", href: "#top" },
    ],
  },
];
