import http from 'node:http';

const PORT = 3000;

function getLandingHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Echo – AI Social Media Management SaaS</title>
<meta name="description" content="One unified platform. Draft once, optimize instantly, and publish simultaneously to all 9 major social networks. Automate your posts, engage with comments, and track growth.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root {
  --bg: #ffffff;
  --soft: #f3f4ff;
  --card: #ffffff;
  --line: #e6e8f5;
  --text: #14151f;
  --mute: #5f6378;
  --blue: #2a2fe0;
  --blue-hover: #2025bf;
  --dark: #18181b;
  --yel: #ffd21f;
  --star: #ff9a1f;
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0f1017;
    --soft: #14162a;
    --card: #1a1c2e;
    --line: #2a2d48;
    --text: #f2f3fb;
    --mute: #a4a8c4;
    color-scheme: dark;
  }
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 400 15px/1.65 'Poppins', system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }
.w { max-width: 1140px; margin: 0 auto; padding: 0 24px; }

header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(8px);
}

header .w {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 20px;
  letter-spacing: -0.02em;
}

.logo-badge {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--blue);
  color: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 2px 6px rgba(42, 47, 224, 0.3);
}

nav.desktop-nav {
  display: flex;
  gap: 32px;
  font-size: 14.5px;
  font-weight: 500;
  color: var(--mute);
}

nav.desktop-nav a { transition: color 0.15s ease; }
nav.desktop-nav a:hover { color: var(--blue); }

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 0;
  background: transparent;
  color: var(--mute);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.15s;
}

.search-btn:hover {
  background: var(--soft);
  color: var(--text);
}

.nav-signin {
  font-size: 14px;
  font-weight: 600;
  color: var(--mute);
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.15s;
}

.nav-signin:hover {
  color: var(--blue);
  background: var(--soft);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 9999px;
  padding: 11px 24px;
  font: 600 14px 'Poppins', sans-serif;
  color: #fff;
  background: var(--blue);
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.btn:hover {
  background: var(--blue-hover);
  transform: translateY(-1px);
}

.btn.outlined {
  background: transparent;
  color: #fff;
  border: 1px solid #4a4a52;
  box-shadow: none;
}

.btn.outlined:hover {
  border-color: rgba(255,255,255,0.7);
  background: rgba(255,255,255,0.06);
}

.btn.card-outline {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--line);
  width: 100%;
  justify-content: center;
}

.btn.card-outline:hover {
  border-color: var(--blue);
  color: var(--blue);
}

.btn.card-popular {
  background: #ffffff;
  color: var(--blue);
  width: 100%;
  justify-content: center;
}

.btn.card-popular:hover {
  background: #f8f9ff;
}

.hero-grid {
  background-color: #18181b;
  background-image:
    linear-gradient(rgba(255,255,255,.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.09) 1px, transparent 1px);
  background-size: 48px 48px;
  color: #fff;
  text-align: center;
  padding: 84px 0 0;
  position: relative;
  overflow: hidden;
}

.hero-grid h1 {
  font-size: clamp(34px, 5.5vw, 60px);
  line-height: 1.14;
  font-weight: 700;
  margin: 0 auto 20px;
  max-width: 760px;
  letter-spacing: -0.025em;
}

.hero-grid p.lead {
  max-width: 620px;
  margin: 0 auto 34px;
  color: #c9cad6;
  font-size: 15.5px;
  line-height: 1.65;
}

.hero-cta {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 56px;
}

.doodle {
  position: absolute;
  pointer-events: none;
  user-select: none;
}
.doodle-squiggle { left: 6%; top: 96px; width: 72px; }
.doodle-asterisk { left: 18%; top: 230px; width: 44px; }
.doodle-arrow { right: 7%; top: 110px; width: 124px; }

.mockup-card {
  margin: 0 auto;
  max-width: 880px;
  background: var(--card);
  color: var(--text);
  border-radius: 16px 16px 0 0;
  padding: 18px 20px 0;
  position: relative;
  box-shadow: 0 -10px 40px rgba(0,0,0,0.35);
  border: 1px solid rgba(255,255,255,0.1);
  border-bottom: 0;
}

.mockup-dots {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 16px;
}

.mockup-dots b {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot-red { background: #ff5f56; }
.dot-yellow { background: #ffbd2e; }
.dot-green { background: #27c93f; }
.mockup-url {
  margin-left: 10px;
  font-size: 12px;
  color: var(--mute);
  font-weight: 500;
}

.mockup-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 16px;
  text-align: left;
}

.mockup-box {
  background: var(--soft);
  border-radius: 12px;
  padding: 18px;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.post-item {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.post-app-badge {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.post-line-1 { height: 10px; border-radius: 5px; background: var(--line); width: 75%; margin-bottom: 6px; }
.post-line-2 { height: 8px; border-radius: 4px; background: var(--line); width: 45%; }

.chart-bars {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 110px;
  margin: 16px 0 10px;
}

.chart-bars i {
  flex: 1;
  border-radius: 4px 4px 0 0;
  background: var(--blue);
}

.mockup-stats {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--mute);
  padding-top: 10px;
  border-top: 1px solid var(--line);
}

.mockup-stats b {
  display: block;
  color: var(--text);
  font-size: 14px;
  font-weight: 700;
}

.platform-strip {
  padding: 40px 0;
  border-bottom: 1px solid var(--line);
  background: var(--bg);
  text-align: center;
  overflow: hidden;
}

.platform-strip small {
  display: block;
  color: var(--mute);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
  margin-bottom: 22px;
}

.marquee-container {
  display: flex;
  overflow: hidden;
  user-select: none;
}

.marquee-track {
  display: flex;
  gap: 40px;
  width: max-content;
  animation: scrollMarquee 32s linear infinite;
  font-weight: 600;
  font-size: 14px;
  color: var(--text);
}

.marquee-track:hover { animation-play-state: paused; }
@keyframes scrollMarquee { to { transform: translateX(-50%); } }

.platform-tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px;
  border-radius: 8px;
}

.platform-logo-icon {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  color: #fff;
  flex-shrink: 0;
}

section { padding: 88px 0; }
section.soft { background: var(--soft); }

.section-header {
  text-align: center;
  max-width: 620px;
  margin: 0 auto 52px;
}

.section-label {
  display: block;
  color: var(--blue);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}

.section-header h2 {
  font-size: clamp(28px, 4vw, 38px);
  line-height: 1.2;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.02em;
}

.section-header p {
  color: var(--mute);
  margin: 14px 0 0;
  font-size: 15px;
  line-height: 1.6;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 32px 28px;
  transition: box-shadow 0.2s, transform 0.2s;
}

.card:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.04); }

.huge-icon-box {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: var(--soft);
  border: 1px solid var(--line);
  display: grid;
  place-items: center;
  margin-bottom: 24px;
  color: var(--blue);
}

.huge-icon-box svg { width: 28px; height: 28px; }

.card h3 {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.card p {
  margin: 0;
  color: var(--mute);
  font-size: 14px;
  line-height: 1.6;
}

.pricing-toggle-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 48px;
}

.pricing-toggle {
  display: inline-flex;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 9999px;
  padding: 4px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}

.pricing-toggle button {
  border: 0;
  background: none;
  color: var(--mute);
  font: 600 13px 'Poppins', sans-serif;
  padding: 8px 22px;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.pricing-toggle button.active {
  background: var(--blue);
  color: #fff;
  box-shadow: 0 2px 6px rgba(42, 47, 224, 0.3);
}

.pricing-grid .card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 480px;
}

.card.popular {
  background: var(--dark);
  color: #fff;
  border: 2px solid var(--blue);
  position: relative;
  box-shadow: 0 12px 36px rgba(0,0,0,0.25);
  transform: translateY(-4px);
}

.card.popular p, .card.popular small { color: #c9cad6; }

.popular-badge {
  position: absolute;
  top: -13px;
  right: 28px;
  background: var(--blue);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 14px;
  border-radius: 9999px;
}

.plan-price {
  font-size: 46px;
  font-weight: 800;
  margin: 16px 0 4px;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.plan-price span {
  font-size: 14px;
  color: var(--mute);
  font-weight: 400;
}

.card.popular .plan-price span { color: #c9cad6; }

.feature-list {
  list-style: none;
  padding: 0;
  margin: 24px 0 32px;
  flex: 1;
  font-size: 14px;
  display: grid;
  gap: 12px;
  align-content: start;
}

.feature-list li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.feature-list li b { color: var(--blue); font-size: 14px; }
.card.popular .feature-list li b { color: var(--yel); }

.masonry-columns {
  columns: 3;
  column-gap: 24px;
}

.testimonial-card {
  break-inside: avoid;
  background: var(--dark);
  color: #fff;
  border-radius: 16px;
  padding: 28px;
  margin-bottom: 24px;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}

.testimonial-stars {
  color: var(--star);
  letter-spacing: 3px;
  font-size: 15px;
  margin-bottom: 12px;
}

.testimonial-card h4 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 700;
}

.testimonial-card h4 span {
  font-size: 12px;
  font-weight: 400;
  color: #a4a6b8;
  margin-right: 6px;
}

.testimonial-card p {
  margin: 0 0 20px;
  color: #d4d5e0;
  font-size: 14px;
  line-height: 1.6;
}

.testimonial-author {
  font-size: 13.5px;
  font-weight: 600;
  color: #ffffff;
}

.testimonial-role {
  font-size: 12px;
  color: #a4a6b8;
  display: block;
}

.faq-wrap {
  max-width: 720px;
  margin: 0 auto;
  display: grid;
  gap: 14px;
}

details {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 0 24px;
  transition: all 0.2s ease;
}

summary {
  cursor: pointer;
  list-style: none;
  padding: 20px 0;
  font-weight: 600;
  font-size: 15.5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  user-select: none;
}

summary::-webkit-details-marker { display: none; }
summary::after {
  content: "+";
  color: var(--blue);
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
}

details[open] summary::after { content: "–"; }

details p {
  margin: 0 0 20px;
  color: var(--mute);
  font-size: 14px;
  line-height: 1.6;
  border-top: 1px solid var(--line);
  padding-top: 14px;
}

.cta-box-outer {
  background: var(--blue);
  color: #fff;
  border-radius: 24px;
  padding: 56px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
  box-shadow: 0 16px 40px rgba(42, 47, 224, 0.28);
}

.cta-box-outer h2 {
  font-size: clamp(26px, 3.8vw, 36px);
  line-height: 1.2;
  max-width: 520px;
  margin: 0;
  font-weight: 700;
}

.cta-box-outer p {
  max-width: 500px;
  margin: 12px 0 0;
  color: #d8d9ff;
  font-size: 15px;
  line-height: 1.6;
}

.btn-white {
  background: #ffffff;
  color: var(--blue);
  padding: 13px 28px;
  font-size: 15px;
}

.btn-white:hover { background: #f8f9ff; }

footer {
  border-top: 1px solid var(--line);
  padding: 64px 0 32px;
  background: var(--bg);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 32px;
  font-size: 14px;
  color: var(--mute);
}

.footer-grid h4 {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
}

.footer-grid a {
  display: block;
  margin-bottom: 10px;
  transition: color 0.15s;
}

.footer-grid a:hover { color: var(--blue); }

.footer-grid p {
  margin: 14px 0;
  max-width: 300px;
  line-height: 1.6;
}

.copyright {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  text-align: center;
  font-size: 13px;
  color: var(--mute);
}

.copyright strong { color: var(--text); }

.back-to-top {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--blue);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 20px;
  box-shadow: 0 8px 24px rgba(42, 47, 224, 0.4);
  z-index: 40;
  cursor: pointer;
  transition: transform 0.15s, background 0.15s;
}

.back-to-top:hover {
  background: var(--blue-hover);
  transform: translateY(-2px);
}

@media (max-width: 920px) {
  nav.desktop-nav { display: none; }
  .grid-3 { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .masonry-columns { columns: 1; }
  .mockup-grid { grid-template-columns: 1fr; }
  .pricing-grid .card { min-height: 0; }
  .card.popular { transform: none; }
  .cta-box-outer { padding: 36px 28px; }
  .doodle { display: none; }
}

@media (max-width: 580px) {
  .footer-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
  html { scroll-behavior: auto; }
}
</style>
</head>
<body>

<!-- Header / Sticky Navbar -->
<header>
  <div class="w">
    <a class="logo" href="#top">
      <span class="logo-badge">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 14a4 4 0 0 1 8 0v2a4 4 0 0 0 8 0"/>
          <path d="M4 8a4 4 0 0 1 8 0v2a4 4 0 0 0 8 0"/>
        </svg>
      </span>
      <span>Echo</span>
    </a>

    <nav class="desktop-nav" aria-label="Main Navigation">
      <a href="#features">Features</a>
      <a href="#how">How it works</a>
      <a href="#pricing">Pricing</a>
      <a href="#reviews">Reviews</a>
      <a href="#faq">FAQ</a>
    </nav>

    <div class="nav-actions">
      <button class="search-btn" aria-label="Search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </button>
      <a class="nav-signin" href="/sign-in">Sign in</a>
      <a class="btn" href="/sign-up">
        <span>Get started</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</header>

<main id="top">
  <!-- Hero Section -->
  <div class="hero-grid">
    <svg class="doodle doodle-squiggle" viewBox="0 0 70 24" fill="none" stroke="#ffd21f" stroke-width="4" stroke-linecap="round">
      <path d="M3 14c8-14 14 8 22-2s14 8 22-2 14 6 20-4"/>
    </svg>
    <svg class="doodle doodle-asterisk" viewBox="0 0 44 44" stroke="#ffd21f" stroke-width="4" stroke-linecap="round">
      <path d="M22 3v38M5 12l34 20M39 12L5 32"/>
    </svg>
    <svg class="doodle doodle-arrow" viewBox="0 0 130 90" fill="none" stroke="#ffd21f" stroke-width="4" stroke-linecap="round">
      <path d="M122 6C100 4 40 20 18 74M18 74l-3-26M18 74l24-10"/>
    </svg>

    <div class="w">
      <h1>One unified platform. AI-driven success.</h1>
      <p class="lead">Draft once, optimize instantly with artificial intelligence, and publish simultaneously to all 9 major social networks. Automate your posts, engage with comments, and track growth with one gorgeous dashboard.</p>
      
      <div class="hero-cta">
        <a class="btn" href="/sign-up">
          <span>Start for free</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a class="btn outlined" href="#how">
          <span>▷ Watch demo</span>
        </a>
      </div>

      <!-- Dashboard Mockup Card -->
      <div class="mockup-card" aria-hidden="true">
        <div class="mockup-dots">
          <b class="dot-red"></b>
          <b class="dot-yellow"></b>
          <b class="dot-green"></b>
          <span class="mockup-url">echo.app/dashboard</span>
        </div>

        <div class="mockup-grid">
          <div class="mockup-box">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <span style="font-size:11.5px; font-weight:700; text-transform:uppercase; color:var(--mute); letter-spacing:0.05em;">Multi-Channel Queue</span>
                <span style="font-size:11px; font-weight:600; color:var(--blue); background:rgba(42,47,224,0.1); padding:2px 8px; border-radius:99px;">9 connected</span>
              </div>

              <div class="post-item">
                <div class="post-app-badge" style="background:#111111;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#ffffff"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </div>
                <div style="flex:1">
                  <div class="post-line-1"></div>
                  <div class="post-line-2"></div>
                </div>
              </div>

              <div class="post-item">
                <div class="post-app-badge" style="background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </div>
                <div style="flex:1">
                  <div class="post-line-1" style="width:65%"></div>
                  <div class="post-line-2" style="width:30%"></div>
                </div>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--mute); padding-top:10px; border-top:1px solid var(--line);">
              <span>Next publish: 16:30</span>
              <span style="color:var(--blue); font-weight:600;">Status: Ready</span>
            </div>
          </div>

          <div class="mockup-box">
            <div>
              <span style="font-size:11.5px; font-weight:700; text-transform:uppercase; color:var(--mute); letter-spacing:0.05em;">Audience Velocity</span>
              <div class="chart-bars">
                <i style="height:25%; opacity:0.35;"></i>
                <i style="height:42%; opacity:0.5;"></i>
                <i style="height:38%; opacity:0.65;"></i>
                <i style="height:58%; opacity:0.75;"></i>
                <i style="height:50%; opacity:0.85;"></i>
                <i style="height:92%;"></i>
              </div>
            </div>

            <div class="mockup-stats">
              <span>Followers<b>+4,821</b></span>
              <span style="text-align:right;">Engagement<b>8.4%</b></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Scrolling Platform Strip -->
  <div class="platform-strip">
    <small>Works with all your favorite platforms</small>
    <div class="marquee-container">
      <div class="marquee-track">
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#111;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></span>Twitter / X</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/></svg></span>Instagram</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#0A66C2;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0-.01-3.24 1.62 1.62 0 0 0 .01 3.24M7.86 18.5V10.1H5.06v8.4h2.8z"/></svg></span>LinkedIn</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#111;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M12.186 24c-3.59 0-6.425-.97-8.43-2.883C1.65 19.102.6 16.347.6 12.915.6 9.42 1.666 6.64 3.77 4.65 5.82 2.71 8.71 1.7 12.36 1.7c3.67 0 6.55.99 8.57 2.94 1.99 1.92 3.01 4.67 3.03 8.16h-3.66c-.02-2.39-.67-4.22-1.92-5.46-1.29-1.28-3.32-1.93-6.02-1.93-2.6 0-4.63.69-6.04 2.05-1.46 1.41-2.2 3.44-2.2 6.03 0 2.55.73 4.57 2.16 6 1.39 1.39 3.4 2.09 5.98 2.09 3.05 0 5.34-.99 6.8-2.95l2.67 2.37C19.86 23.01 16.51 24 12.186 24z"/></svg></span>Threads</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#1877F2;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.704 0-1.248.096-1.631.288-.383.192-.613.43-.69.714-.077.284-.116.66-.116 1.13v1.85h3.913l-.538 3.667h-3.375v7.98h-4.643z"/></svg></span>Facebook</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#000;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M12.525.02c1.31 0 2.6.43 3.66 1.22 1.16.86 1.94 2.1 2.21 3.5.42.06.84.09 1.26.09v3.7c-.52-.02-1.04-.08-1.55-.18-.53-.1-1.04-.26-1.53-.47v8.52c0 2.05-.72 4.02-2.03 5.56-1.31 1.54-3.13 2.45-5.08 2.54-2.07.1-4.1-.64-5.63-2.05-1.53-1.41-2.42-3.38-2.47-5.46-.05-2.08.74-4.09 2.2-5.57 1.47-1.48 3.46-2.31 5.54-2.31.33 0 .67.02 1 .07v3.78c-.3-.08-.62-.12-.94-.12-1.07 0-2.1.43-2.86 1.18-.75.76-1.18 1.78-1.18 2.85s.43 2.09 1.18 2.85c.76.76 1.79 1.18 2.86 1.18 1.07 0 2.1-.42 2.86-1.18.75-.76 1.18-1.78 1.18-2.85V.02h-2.66z"/></svg></span>TikTok</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#FF0000;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></span>YouTube</span>
        <span class="platform-tag"><span class="platform-logo-icon" style="background:#E60023;"><svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><path d="M12 0a12 12 0 0 0-4.37 23.18c-.06-.99-.1-2.52.02-3.6.11-.99 1.4-5.91 1.4-5.91s-.36-.71-.36-1.77c0-1.66.96-2.9 2.16-2.9 1.02 0 1.51.77 1.51 1.69 0 1.03-.65 2.56-.99 3.99-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.26 3.78-5.51 0-2.88-2.07-4.89-5.03-4.89-3.43 0-5.44 2.57-5.44 5.23 0 1.03.4 2.14.9 2.75.1.12.11.23.08.35-.09.38-.3 1.22-.34 1.39-.06.22-.18.27-.42.16-1.57-.73-2.55-3.03-2.55-4.87 0-3.97 2.89-7.61 8.32-7.61 4.37 0 7.76 3.11 7.76 7.27 0 4.34-2.74 7.84-6.54 7.84-1.28 0-2.48-.66-2.89-1.45l-.79 3c-.28 1.1-.1 2.45-.02 3.41A12 12 0 1 0 12 0z"/></svg></span>Pinterest</span>
      </div>
    </div>
  </div>

  <!-- Features Section -->
  <section id="features" class="soft">
    <div class="w">
      <div class="section-header">
        <span class="section-label">Core capabilities</span>
        <h2>Engineered to automate your brand growth</h2>
        <p>Everything you need to craft high-impact social content, schedule automatically at prime times, and auto-engage your community.</p>
      </div>

      <div class="grid-3">
        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
            </svg>
          </div>
          <h3>Multi-platform publishing</h3>
          <p>Draft your content once and queue it to publish to all 9 platforms at the same time. Customize captions, schedules, and media per network.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="3" ry="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="12" cy="15" r="2.5"/><polyline points="12 14 12 15 13.5 15"/>
            </svg>
          </div>
          <h3>Smart scheduling</h3>
          <p>Our algorithm schedules your posts for the times your followers are most active, so you get more visibility, reach, and interaction.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2l2.1 2.1M6.3 17.7l2.1-2.1m7.2-7.2l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/>
            </svg>
          </div>
          <h3>AI content assistant</h3>
          <p>Write high-quality posts, threads, and viral hashtags instantly, custom-tailored to your company's professional brand voice.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><circle cx="9" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="15" cy="12" r="1" fill="currentColor"/>
            </svg>
          </div>
          <h3>Auto-reply automation</h3>
          <p>Answer comments and direct messages instantly with an AI assistant that communicates with your tone and predefined guardrails.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><circle cx="14" cy="12" r="2"/><path d="m8 16 3.5-3.5 2 2"/>
            </svg>
          </div>
          <h3>Media library</h3>
          <p>Keep every asset in one organized place. Tag files, manage them, and resize for platform specifications with drag-and-drop tools.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><polyline points="3 8 9 3 15 7 21 2"/>
            </svg>
          </div>
          <h3>Analytics dashboard</h3>
          <p>Track impressions, audience growth, likes, and link clicks across all social channels in one unified, real-time command center.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- How It Works Section -->
  <section id="how">
    <div class="w">
      <div class="section-header">
        <span class="section-label">How it works</span>
        <h2>Take off in three simple steps</h2>
        <p>Unlock hands-off automation and watch your engagement fly. We build the bridges, intelligent systems drive the cars.</p>
      </div>

      <div class="grid-3">
        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
            </svg>
          </div>
          <h3>1. Connect accounts</h3>
          <p>Link all your platform profiles through official, secure OAuth integrations in one click without giving away passwords.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/><path d="m15 5 4 4"/>
            </svg>
          </div>
          <h3>2. Draft &amp; schedule</h3>
          <p>Generate magnetic posts with AI writing assistance, then assign them to intelligent calendar slots that hit peak attention.</p>
        </div>

        <div class="card">
          <div class="huge-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2 5-2"/><path d="M12 15v5s3.03-.55 4.5-2c1.63-1.62 2-5 2-5"/>
            </svg>
          </div>
          <h3>3. Automate &amp; grow</h3>
          <p>Let the smart engine publish on time and auto-respond to community comments while your audience and conversions compound.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing Section -->
  <section id="pricing" class="soft">
    <div class="w">
      <div class="section-header" style="margin-bottom:32px;">
        <span class="section-label">Pricing plans</span>
        <h2>Transparent pricing for any scale</h2>
      </div>

      <div class="pricing-toggle-wrap">
        <div class="pricing-toggle" role="group" aria-label="Billing frequency toggle">
          <button class="active" id="btn-monthly" onclick="setBilling(false)">Monthly</button>
          <button id="btn-annual" onclick="setBilling(true)">Annually · save 20%</button>
        </div>
      </div>

      <div class="grid-3 pricing-grid">
        <div class="card">
          <div>
            <h3>Free plan</h3>
            <small>For personal accounts and testing</small>
            <div class="plan-price">$0<span>/mo</span></div>
            <ul class="feature-list">
              <li><b>✓</b> 3 platform accounts</li>
              <li><b>✓</b> 10 scheduled posts / month</li>
              <li><b>✓</b> Basic post scheduling</li>
              <li><b>✓</b> AI assistant (5 drafts / mo)</li>
            </ul>
          </div>
          <a class="btn card-outline" href="/sign-up">
            <span>Get started free</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="card popular">
          <span class="popular-badge">Most popular</span>
          <div>
            <h3>Pro professional</h3>
            <small>For active creators and marketers</small>
            <div class="plan-price"><span id="price-pro" style="font-size:inherit; color:inherit; font-weight:inherit;">$19</span><span>/mo</span></div>
            <ul class="feature-list">
              <li><b>✓</b> 10 platform accounts</li>
              <li><b>✓</b> Unlimited scheduled posts</li>
              <li><b>✓</b> Smart queue optimization</li>
              <li><b>✓</b> AI writing assistant (unlimited)</li>
              <li><b>✓</b> Auto-reply AI (50 replies / mo)</li>
              <li><b>✓</b> Advanced analytics dashboard</li>
            </ul>
          </div>
          <a class="btn card-popular" href="/sign-up">
            <span>Upgrade to Pro</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="card">
          <div>
            <h3>Business enterprise</h3>
            <small>For brands and agencies</small>
            <div class="plan-price"><span id="price-biz" style="font-size:inherit; color:inherit; font-weight:inherit;">$49</span><span>/mo</span></div>
            <ul class="feature-list">
              <li><b>✓</b> 30 platform accounts</li>
              <li><b>✓</b> Unlimited scheduled posts</li>
              <li><b>✓</b> Multi-user collaboration (3 slots)</li>
              <li><b>✓</b> Auto-reply AI (unlimited)</li>
              <li><b>✓</b> Deep custom analytics reports</li>
              <li><b>✓</b> White-label brand exporting</li>
              <li><b>✓</b> 24/7 priority VIP support</li>
            </ul>
          </div>
          <a class="btn card-outline" href="/sign-up">
            <span>Get Business now</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section id="reviews">
    <div class="w">
      <div class="section-header">
        <span class="section-label">Testimonials</span>
        <h2>Loved by creators and brands</h2>
        <p>Here is what marketers, developers, and online business owners are saying about our social automation engine.</p>
      </div>

      <div class="masonry-columns">
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <h4><span>for</span>Workflow</h4>
          <p>&ldquo;Echo completely transformed our workflow. The AI generator writes captions that fit our technical brand voice, saving us over 15 hours every week.&rdquo;</p>
          <div class="testimonial-author">Sarah Jenkins</div>
          <span class="testimonial-role">Social media manager, TechFlow</span>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <h4><span>for</span>Auto-Reply</h4>
          <p>&ldquo;Automating comment responses with AI Auto-Reply doubled our inbound leads on LinkedIn and Instagram in under 3 weeks. An essential growth tool.&rdquo;</p>
          <div class="testimonial-author">Marcus Chen</div>
          <span class="testimonial-role">Founder, GrowthLab</span>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <h4><span>for</span>Ease of use</h4>
          <p>&ldquo;Setup took minutes. Connecting accounts and scheduling a week of posts felt simple from day one. Hands down the smoothest SaaS I've adopted this year.&rdquo;</p>
          <div class="testimonial-author">Amaka O.</div>
          <span class="testimonial-role">Content creator</span>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <h4><span>for</span>Multi-Platform</h4>
          <p>&ldquo;Publishing to TikTok, Threads, and LinkedIn simultaneously with custom formatting gave our team massive leverage. We scaled client throughput by 300%.&rdquo;</p>
          <div class="testimonial-author">David Miller</div>
          <span class="testimonial-role">Agency Director, ScaleVibe</span>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <h4><span>for</span>Analytics</h4>
          <p>&ldquo;The consolidated analytics dashboard gave us insights we never had before. Knowing exact peak engagement hours across regions boosted our reach by 140%.&rdquo;</p>
          <div class="testimonial-author">Elena Rostova</div>
          <span class="testimonial-role">VP of Growth, Horizon Media</span>
        </div>

        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <h4><span>for</span>AI Precision</h4>
          <p>&ldquo;Unlike generic chatbot drafts, Echo understands platform nuances, character limits, and audience tone for each network. Our engagement jumped right away.&rdquo;</p>
          <div class="testimonial-author">James Kowalski</div>
          <span class="testimonial-role">B2B SaaS Founder</span>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ Section -->
  <section id="faq" class="soft">
    <div class="w">
      <div class="section-header">
        <span class="section-label">Questions &amp; answers</span>
        <h2>Frequently asked questions</h2>
        <p>Got queries? We have answers. Find everything you need to know about setting up and automating your post pipeline.</p>
      </div>

      <div class="faq-wrap">
        <details>
          <summary>Which social media platforms do you support?</summary>
          <p>Twitter / X, Instagram, LinkedIn, Threads, Facebook, TikTok, YouTube, Pinterest, and more, all managed from one unified dashboard.</p>
        </details>
        <details>
          <summary>How does the AI Content Assistant generate brand-accurate posts?</summary>
          <p>You configure your brand voice, tone guidelines, and key themes once. The assistant uses fine-tuned models to draft posts, threads, hooks, and hashtags that match your brand tone consistently.</p>
        </details>
        <details>
          <summary>Is my account security guaranteed with so many platform links?</summary>
          <p>Yes. Every social channel connects strictly through official OAuth 2.0 flows with granular scoped permissions. We never see or store your platform passwords, and all tokens are encrypted with bank-grade security.</p>
        </details>
        <details>
          <summary>What is Auto-Reply Automation and does it work on all channels?</summary>
          <p>Auto-Reply uses contextual AI to instantly reply to comments and direct messages using guidelines you control. Availability depends on each platform’s official API developer policies.</p>
        </details>
        <details>
          <summary>Can I cancel my subscription, and is there a trial or refund policy?</summary>
          <p>You can upgrade, downgrade, or cancel anytime from your billing settings. The Free plan allows you to test and explore the product indefinitely without entering a credit card.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- Call to Action Box -->
  <section>
    <div class="w">
      <div class="cta-box-outer">
        <div>
          <h2>Ready to take control of your social presence?</h2>
          <p>Connect your 9 favorite platforms today, draft automated content, and enjoy hassle-free posting. Join hundreds of growing social leaders.</p>
        </div>
        <a class="btn btn-white" href="/sign-up">
          <span>Get started free</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="w">
    <div class="footer-grid">
      <div>
        <a class="logo" href="#top">
          <span class="logo-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 14a4 4 0 0 1 8 0v2a4 4 0 0 0 8 0"/>
              <path d="M4 8a4 4 0 0 1 8 0v2a4 4 0 0 0 8 0"/>
            </svg>
          </span>
          <span>Echo</span>
        </a>
        <p>Unified social media management designed to connect, publish, auto-reply, and track growth across 9 major platforms with speed and reliability.</p>
      </div>

      <div>
        <h4>Product</h4>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing options</a>
        <a href="#how">How it works</a>
        <a href="#features">Integrations</a>
      </div>

      <div>
        <h4>Company</h4>
        <a href="#top">About us</a>
        <a href="#top">Blog news</a>
        <a href="#top">Careers</a>
        <a href="#top">Press assets</a>
      </div>

      <div>
        <h4>Legal &amp; security</h4>
        <a href="#top">Privacy policy</a>
        <a href="#top">Terms of service</a>
        <a href="#top">Security rules</a>
        <a href="#top">Contact support</a>
      </div>
    </div>

    <div class="copyright">
      Copyright &copy; 2026 <strong>Echo AI</strong>. All rights reserved.
    </div>
  </div>
</footer>

<a class="back-to-top" href="#top" aria-label="Back to top">↑</a>

<script>
function setBilling(isAnnual) {
  document.getElementById('btn-monthly').classList.toggle('active', !isAnnual);
  document.getElementById('btn-annual').classList.toggle('active', isAnnual);
  document.getElementById('price-pro').textContent = isAnnual ? '$15' : '$19';
  document.getElementById('price-biz').textContent = isAnnual ? '$39' : '$49';
}
</script>
</body>
</html>`;
}

function getAuthHtml(mode) {
  const isSignUp = mode === 'sign-up';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${isSignUp ? 'Create your account' : 'Sign in to Echo'} – Echo</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f8f9fc;
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: #18181b;
  padding: 24px;
}
.auth-wrapper {
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.auth-card {
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 16px;
  width: 100%;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}
.auth-main {
  padding: 38px 32px 28px;
  text-align: center;
}
.auth-main h1 {
  font-size: 21px;
  font-weight: 700;
  color: #18181b;
  letter-spacing: -0.015em;
  margin-bottom: 6px;
}
.auth-main p.subtitle {
  font-size: 13.5px;
  color: #71717a;
  line-height: 1.5;
  margin-bottom: 22px;
}
.oauth-btn {
  width: 100%;
  height: 42px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  background: #ffffff;
  color: #18181b;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.oauth-btn:hover {
  background: #fafafa;
  border-color: #d4d4d8;
}
.oauth-btn svg {
  flex-shrink: 0;
}
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
  color: #71717a;
  font-size: 12px;
}
.divider::before, .divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #e4e4e7;
}
.field-group {
  text-align: left;
  margin-bottom: 16px;
}
.field-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.field-header label {
  font-size: 13px;
  font-weight: 600;
  color: #18181b;
}
.badge-last-used {
  background: #f4f4f5;
  color: #71717a;
  border: 1px solid #e4e4e7;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  padding: 1px 7px;
}
.forgot-link {
  font-size: 12.5px;
  color: #18181b;
  font-weight: 500;
  text-decoration: none;
}
.forgot-link:hover {
  text-decoration: underline;
}
.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.input-wrap input {
  width: 100%;
  height: 42px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  padding: 0 14px;
  font-family: inherit;
  font-size: 14px;
  color: #18181b;
  background: #fff;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input-wrap input.has-toggle {
  padding-right: 40px;
}
.input-wrap input::placeholder {
  color: #a1a1aa;
}
.input-wrap input:focus {
  border-color: #27272a;
  box-shadow: 0 0 0 3px rgba(39, 39, 42, 0.08);
}
.eye-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #71717a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}
.eye-btn:hover {
  color: #18181b;
}
.submit-btn {
  width: 100%;
  height: 42px;
  border: none;
  border-radius: 8px;
  background: #27272a;
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  margin-top: 20px;
  transition: background 0.15s ease;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
.submit-btn:hover {
  background: #18181b;
}
.auth-footer {
  border-top: 1px solid #f4f4f5;
  background: #fafafa;
  padding: 18px 24px;
  text-align: center;
  font-size: 13px;
  color: #52525b;
}
.auth-footer a {
  color: #18181b;
  font-weight: 600;
  text-decoration: none;
  margin-left: 4px;
}
.auth-footer a:hover {
  text-decoration: underline;
}
.back-link {
  display: inline-block;
  margin-top: 18px;
  font-size: 13px;
  color: #71717a;
  text-decoration: none;
  transition: color 0.15s;
}
.back-link:hover {
  color: #18181b;
}

/* Centered Pop-up Modal Box */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 16, 23, 0.65);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  animation: fadeIn 0.2s ease-out;
}
.modal-box {
  background: #ffffff;
  border: 1px solid #e6e8f5;
  border-radius: 24px;
  max-width: 380px;
  width: 100%;
  padding: 38px 28px;
  text-align: center;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
  animation: popIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes popIn { from { opacity: 0; transform: scale(0.92) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }

.modal-icon-badge {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(42, 47, 224, 0.1);
  color: #2a2fe0;
  display: grid;
  place-items: center;
  margin: 0 auto 20px;
}
.modal-box h2 {
  font-size: 21px;
  font-weight: 700;
  margin: 0 0 8px;
  color: #14151f;
  letter-spacing: -0.01em;
}
.modal-box p {
  color: #5f6378;
  font-size: 14px;
  line-height: 1.55;
  margin: 0 0 20px;
}

/* Centered Countdown Number Circle */
.countdown-badge {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #f3f4ff;
  border: 2.5px solid #2a2fe0;
  color: #2a2fe0;
  display: grid;
  place-items: center;
  margin: 10px auto 0;
  font-size: 32px;
  font-weight: 800;
  box-shadow: 0 4px 18px rgba(42, 47, 224, 0.16);
  animation: pulseScale 1s ease-in-out infinite alternate;
}
@keyframes pulseScale {
  from { transform: scale(0.96); }
  to { transform: scale(1.06); }
}
</style>
</head>
<body>
<div class="auth-wrapper">
  <div class="auth-card">
    <div class="auth-main">
      <h1>${isSignUp ? 'Create your account' : 'Sign in to Echo'}</h1>
      <p class="subtitle">${isSignUp ? 'Welcome! Please fill in the details to get started.' : 'Welcome back! Please sign in to continue'}</p>

      <button class="oauth-btn" type="button" onclick="triggerRedirect()">
        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
        <span>Google</span>
      </button>

      <div class="divider">or</div>

      <form onsubmit="event.preventDefault(); triggerRedirect();">
        <div class="field-group">
          <div class="field-header">
            <label for="email">Email address</label>
          </div>
          <div class="input-wrap">
            <input type="email" id="email" placeholder="Enter your email address" required>
          </div>
        </div>

        <div class="field-group">
          <div class="field-header">
            <label for="password">Password</label>
            ${!isSignUp ? '<a class="forgot-link" href="#" onclick="alert(\'Password reset email sent.\'); return false;">Forgot password?</a>' : ''}
          </div>
          <div class="input-wrap">
            <input type="password" id="password" class="has-toggle" placeholder="${isSignUp ? 'Create a password' : 'Enter your password'}" required>
            <button type="button" class="eye-btn" id="eye-btn" onclick="togglePasswordVisibility()" aria-label="Toggle password visibility">
              <svg id="eye-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          </div>
        </div>

        <button type="submit" class="submit-btn">
          <span>Continue</span>
          <span style="font-size:12px;">▸</span>
        </button>
      </form>
    </div>

    <div class="auth-footer">
      ${isSignUp ? 'Already have an account? <a href="/sign-in">Sign in</a>' : "Don't have an account? <a href=\"/sign-up\">Sign up</a>"}
    </div>
  </div>
</div>

<!-- Centered Pop-up Modal Box (With countdown number, no progress bar, no skip button) -->
<div id="redirect-modal" class="modal-overlay" style="display:none;" role="dialog" aria-modal="true">
  <div class="modal-box">
    <div class="modal-icon-badge">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
    </div>
    <h2>Redirecting to Dashboard</h2>
    <p>Authenticating your workspace credentials.<br>Redirecting in...</p>
    
    <div class="countdown-badge">
      <span id="countdown-sec">3</span>
    </div>
  </div>
</div>

<script>
function togglePasswordVisibility() {
  const pwd = document.getElementById('password');
  const eyeIcon = document.getElementById('eye-icon');
  if (pwd.type === 'password') {
    pwd.type = 'text';
    eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    pwd.type = 'password';
    eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

function triggerRedirect() {
  const modal = document.getElementById('redirect-modal');
  const countEl = document.getElementById('countdown-sec');
  
  modal.style.display = 'flex';

  let seconds = 3;
  const interval = setInterval(() => {
    seconds--;
    if (seconds > 0) {
      countEl.textContent = seconds;
    } else {
      clearInterval(interval);
      window.location.href = '/dashboard';
    }
  }, 1000);
}
</script>
</body>
</html>`;
}

function getDashboardHtml(activeRoute = 'dashboard') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dashboard – Echo</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background: #fbfbfd;
  color: #111827;
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 240px;
  background: #ffffff;
  border-right: 1px solid #f1f2f6;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 17px;
  color: #111827;
  text-decoration: none;
  margin-bottom: 22px;
  padding: 0 4px;
}
.sidebar-logo-badge {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 15px;
}
.btn-sidebar-new {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 10px 16px;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 13px;
  border-radius: 12px;
  text-decoration: none;
  margin-bottom: 20px;
  box-shadow: 0 4px 14px rgba(168, 85, 247, 0.25);
  transition: all 0.15s ease;
}
.btn-sidebar-new:hover {
  opacity: 0.95;
  transform: translateY(-1px);
}
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 500;
  color: #6b7280;
  text-decoration: none;
  transition: all 0.15s;
}
.sidebar-link:hover {
  background: #f9fafb;
  color: #111827;
}
.sidebar-link.active {
  color: #111827;
  font-weight: 600;
}
.active-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #8b5cf6;
  margin-left: auto;
}

.main-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.top-header {
  height: 60px;
  padding: 0 36px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  background: transparent;
}
.btn-topbar-new {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 18px;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  color: #fff;
  font-weight: 600;
  font-size: 12.5px;
  border-radius: 9999px;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(168, 85, 247, 0.2);
}
.theme-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid #e5e7eb;
  background: #fff;
  display: grid;
  place-items: center;
  color: #4b5563;
  cursor: pointer;
}
.user-avatar-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #6366f1;
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.dashboard-container {
  padding: 0 36px 36px;
  max-width: 1400px;
}
.page-title {
  font-size: 26px;
  font-weight: 800;
  color: #111827;
  letter-spacing: -0.02em;
  margin: 0 0 4px;
}
.page-subtitle {
  font-size: 13.5px;
  color: #6b7280;
  margin: 0 0 24px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 22px;
}
.stat-box {
  background: #ffffff;
  border: 1px solid #eef0f5;
  border-radius: 16px;
  padding: 22px 24px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.02);
  text-decoration: none;
  color: inherit;
  display: block;
}
.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.stat-label {
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
}
.stat-icon {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
}
.stat-icon.circle {
  border-radius: 50%;
}
.stat-icon.square {
  border-radius: 8px;
}
.stat-num {
  font-size: 32px;
  font-weight: 800;
  color: #111827;
  margin: 10px 0 2px;
  letter-spacing: -0.02em;
}
.stat-sub {
  font-size: 12px;
  color: #9ca3af;
}

.middle-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 18px;
  margin-bottom: 22px;
}
.card-panel {
  background: #ffffff;
  border: 1px solid #eef0f5;
  border-radius: 16px;
  padding: 22px 24px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.02);
}
.panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 16px;
}
.panel-title {
  font-size: 15px;
  font-weight: 700;
  color: #111827;
  margin: 0;
}
.panel-subtitle {
  font-size: 12px;
  color: #6b7280;
  margin: 2px 0 0;
}
.legend-box {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  font-weight: 500;
  color: #6b7280;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}
.legend-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
}
.view-all-link {
  font-size: 12px;
  font-weight: 600;
  color: #7c3aed;
  text-decoration: none;
}
.view-all-link:hover {
  text-decoration: underline;
}

.empty-state {
  min-height: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.empty-state-icon {
  color: #d1d5db;
  margin-bottom: 8px;
}
.empty-state-title {
  font-size: 13.5px;
  font-weight: 600;
  color: #6b7280;
  margin: 0;
}
.empty-state-sub {
  font-size: 12px;
  color: #9ca3af;
  margin: 3px 0 0;
}

/* Subroute Card Styling */
.subroute-box {
  background: #ffffff;
  border: 1px solid #eef0f5;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.02);
}
.btn-pill {
  padding: 8px 16px;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  color: #fff;
  border: 0;
  border-radius: 99px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-pill-secondary {
  padding: 8px 16px;
  background: #f9fafb;
  color: #4b5563;
  border: 1px solid #e5e7eb;
  border-radius: 99px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.channel-chip {
  padding: 6px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  background: #fff;
  color: #111827;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.channel-chip.active {
  background: #8b5cf6;
  color: #fff;
  border-color: #8b5cf6;
}
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 20px;
}
.breadcrumb a {
  color: #7c3aed;
  text-decoration: none;
  font-weight: 600;
}
@media (max-width: 900px) {
  .sidebar { display: none; }
  .stats-row { grid-template-columns: 1fr 1fr; }
  .middle-row { grid-template-columns: 1fr; }
}
</style>
</head>
<body>
<aside class="sidebar">
  <div>
    <a class="sidebar-logo" href="/dashboard">
      <span class="sidebar-logo-badge">E</span>
      <span>Echo</span>
    </a>

    <a class="btn-sidebar-new" href="/compose">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="16" y2="12"></line>
      </svg>
      <span>New Post</span>
    </a>

    <div class="sidebar-nav">
      <a class="sidebar-link ${activeRoute === 'dashboard' ? 'active' : ''}" href="/dashboard">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${activeRoute === 'dashboard' ? '#38bdf8' : '#6b7280'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
        <span>Dashboard</span>
        ${activeRoute === 'dashboard' ? '<span class="active-dot"></span>' : ''}
      </a>

      <a class="sidebar-link ${activeRoute === 'calendar' ? 'active' : ''}" href="/calendar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${activeRoute === 'calendar' ? '#38bdf8' : '#6b7280'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>Calendar</span>
        ${activeRoute === 'calendar' ? '<span class="active-dot"></span>' : ''}
      </a>

      <a class="sidebar-link ${activeRoute === 'auto-reply' ? 'active' : ''}" href="/auto-reply">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${activeRoute === 'auto-reply' ? '#38bdf8' : '#6b7280'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <path d="M10 8l-3 3 3 3"></path>
          <path d="M7 11h7a2 2 0 0 1 2 2v1"></path>
        </svg>
        <span>Auto-Reply</span>
        ${activeRoute === 'auto-reply' ? '<span class="active-dot"></span>' : ''}
      </a>

      <a class="sidebar-link ${activeRoute === 'accounts' ? 'active' : ''}" href="/accounts">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${activeRoute === 'accounts' ? '#38bdf8' : '#6b7280'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
        <span>Accounts</span>
        ${activeRoute === 'accounts' ? '<span class="active-dot"></span>' : ''}
      </a>

      <a class="sidebar-link ${activeRoute === 'settings' ? 'active' : ''}" href="/settings">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${activeRoute === 'settings' ? '#38bdf8' : '#6b7280'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
        <span>Settings</span>
        ${activeRoute === 'settings' ? '<span class="active-dot"></span>' : ''}
      </a>
    </div>
  </div>
</aside>

<div class="main-wrapper">
  <div class="top-header">
    <a href="/compose" class="btn-topbar-new">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="16" y2="12"></line>
      </svg>
      <span>New Post</span>
    </a>

    <div class="theme-circle" title="Toggle Theme">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    </div>

    <div class="user-avatar-circle" title="User Profile">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    </div>
  </div>

  <div class="dashboard-container">
    ${activeRoute === 'dashboard' ? `
    <h1 class="page-title">Dashboard</h1>
    <p class="page-subtitle">Here's what's happening with your content today.</p>

    <!-- Top 4 Stats Row matching screenshot -->
    <div class="stats-row">
      <a href="/calendar" class="stat-box">
        <div class="stat-top">
          <span class="stat-label">Total Published</span>
          <div class="stat-icon circle" style="background:#ecfdf5; color:#10b981; border:1px solid #d1fae5;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>
        <div class="stat-num">0</div>
        <div class="stat-sub">All time</div>
      </a>

      <a href="/calendar" class="stat-box">
        <div class="stat-top">
          <span class="stat-label">Posts Scheduled</span>
          <div class="stat-icon square" style="background:#f5f3ff; color:#8b5cf6; border:1px solid #ede9fe;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
        </div>
        <div class="stat-num">0</div>
        <div class="stat-sub">Upcoming</div>
      </a>

      <a href="/auto-reply" class="stat-box">
        <div class="stat-top">
          <span class="stat-label">Auto-Replies Active</span>
          <div class="stat-icon square" style="background:#f0f9ff; color:#0284c7; border:1px solid #e0f2fe;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              <path d="M10 8l-3 3 3 3"></path>
              <path d="M7 11h7a2 2 0 0 1 2 2v1"></path>
            </svg>
          </div>
        </div>
        <div class="stat-num">0</div>
        <div class="stat-sub">Active rules</div>
      </a>

      <a href="/accounts" class="stat-box">
        <div class="stat-top">
          <span class="stat-label">Connected Accounts</span>
          <div class="stat-icon square" style="background:#fdf2f8; color:#db2777; border:1px solid #fce7f3;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
        </div>
        <div class="stat-num">0</div>
        <div class="stat-sub">Platforms linked</div>
      </a>
    </div>

    <!-- Middle Row: Platform Activity + Upcoming Schedule -->
    <div class="middle-row">
      <!-- Platform Activity (Left) -->
      <div class="card-panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Platform Activity</h3>
            <p class="panel-subtitle">Posts per platform — last 30 days</p>
          </div>
          <div class="legend-box">
            <span class="legend-item"><span class="legend-dot" style="background:#8b5cf6;"></span> Total</span>
            <span class="legend-item"><span class="legend-dot" style="background:#10b981;"></span> Published</span>
            <span class="legend-item"><span class="legend-dot" style="background:#ef4444;"></span> Failed</span>
          </div>
        </div>

        <div class="empty-state">
          <svg class="empty-state-icon" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
            <polyline points="17 6 23 6 23 12"></polyline>
          </svg>
          <p class="empty-state-title">No activity in the last 30 days</p>
          <p class="empty-state-sub">Start posting to see your platform stats.</p>
        </div>
      </div>

      <!-- Upcoming Schedule (Right) -->
      <div class="card-panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">Upcoming Schedule</h3>
            <p class="panel-subtitle">Next 5 scheduled posts</p>
          </div>
          <a href="/calendar" class="view-all-link">View all →</a>
        </div>

        <div class="empty-state">
          <svg class="empty-state-icon" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"></path>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
            <circle cx="16.5" cy="16.5" r="4.5"></circle>
            <polyline points="16.5 14 16.5 16.5 18 18"></polyline>
          </svg>
          <p class="empty-state-title">No upcoming posts</p>
          <p class="empty-state-sub">Schedule a post to see it here.</p>
        </div>
      </div>
    </div>

    <!-- Bottom Row: Recent Posts -->
    <div class="card-panel">
      <div class="panel-header">
        <div>
          <h3 class="panel-title">Recent Posts</h3>
          <p class="panel-subtitle">Last 10 posts across all platforms</p>
        </div>
        <a href="/calendar" class="view-all-link">View all →</a>
      </div>

      <div class="empty-state" style="min-height: 180px;">
        <svg class="empty-state-icon" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        <p class="empty-state-title">No posts yet</p>
        <p class="empty-state-sub">Create your first post to get started.</p>
      </div>
    </div>
    ` : activeRoute === 'compose' ? `
    <div class="breadcrumb">
      <a href="/dashboard">← Back to Dashboard</a>
      <span>/</span>
      <span>Compose Post</span>
    </div>

    <div class="subroute-box">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:16px;">
        <div>
          <h2 style="font-size:18px; font-weight:700;">Create &amp; Distribute Content</h2>
          <p style="color:#6b7280; font-size:13.5px; margin-top:2px;">Draft your post once. Echo optimizes the caption and formatting for all target platforms.</p>
        </div>
        <a href="/accounts" style="font-size:12px; color:#7c3aed; font-weight:600; text-decoration:none;">+ Link Channels</a>
      </div>

      <div style="margin-bottom:16px;">
        <span style="font-size:12px; font-weight:700; display:block; margin-bottom:8px; color:#6b7280;">SELECT TARGET CHANNELS:</span>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <span class="channel-chip active" onclick="this.classList.toggle('active')">Twitter / X</span>
          <span class="channel-chip active" onclick="this.classList.toggle('active')">Instagram</span>
          <span class="channel-chip active" onclick="this.classList.toggle('active')">LinkedIn</span>
          <span class="channel-chip active" onclick="this.classList.toggle('active')">Threads</span>
          <span class="channel-chip active" onclick="this.classList.toggle('active')">TikTok</span>
          <span class="channel-chip active" onclick="this.classList.toggle('active')">YouTube</span>
          <span class="channel-chip active" onclick="this.classList.toggle('active')">Pinterest</span>
        </div>
      </div>

      <div style="display:grid; gap:16px;">
        <textarea rows="5" id="composeContent" style="width:100%; border:1px solid #e5e7eb; border-radius:12px; padding:14px; font-family:inherit; outline:none; font-size:14px;" placeholder="What do you want to share across your channels today?">🚀 Excited to announce our newest update! Unified intelligence for creators and teams.</textarea>
        
        <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
          <button class="btn-pill" onclick="alert('Post published successfully!'); window.location.href='/dashboard';">Publish Now ↗</button>
          <button class="btn-pill-secondary" onclick="alert('Post scheduled for next optimal slot!'); window.location.href='/calendar';">Schedule for Best Time 📅</button>
          <button class="btn-pill-secondary" onclick="alert('Draft saved!'); window.location.href='/dashboard';">Save Draft</button>
          <a href="/dashboard" style="font-size:13px; color:#6b7280; text-decoration:none; margin-left:auto;">Cancel</a>
        </div>
      </div>
    </div>
    ` : activeRoute === 'accounts' ? `
    <div class="breadcrumb">
      <a href="/dashboard">← Back to Dashboard</a>
      <span>/</span>
      <span>Connected Accounts</span>
    </div>

    <div class="subroute-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
        <div>
          <h2 style="font-size:18px; font-weight:700;">Active OAuth Social Accounts</h2>
          <p style="color:#6b7280; font-size:13.5px; margin-top:2px;">Connect and authenticate your social platforms.</p>
        </div>
        <a href="/compose" class="btn-pill" style="font-size:12px;">+ Compose Post</a>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:14px;">
        <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:12px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
          <div><b>Twitter / X</b><small style="display:block; color:#6b7280;">Connected</small></div>
          <a href="/compose" style="font-size:11px; font-weight:600; color:#10b981; background:rgba(16,185,129,0.1); padding:3px 8px; border-radius:99px; text-decoration:none;">Post ↗</a>
        </div>
        <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:12px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
          <div><b>Instagram</b><small style="display:block; color:#6b7280;">Connected</small></div>
          <a href="/compose" style="font-size:11px; font-weight:600; color:#10b981; background:rgba(16,185,129,0.1); padding:3px 8px; border-radius:99px; text-decoration:none;">Post ↗</a>
        </div>
        <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:12px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
          <div><b>LinkedIn</b><small style="display:block; color:#6b7280;">Connected</small></div>
          <a href="/compose" style="font-size:11px; font-weight:600; color:#10b981; background:rgba(16,185,129,0.1); padding:3px 8px; border-radius:99px; text-decoration:none;">Post ↗</a>
        </div>
        <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:12px; padding:16px; display:flex; justify-content:space-between; align-items:center;">
          <div><b>YouTube</b><small style="display:block; color:#6b7280;">Connected</small></div>
          <a href="/compose" style="font-size:11px; font-weight:600; color:#10b981; background:rgba(16,185,129,0.1); padding:3px 8px; border-radius:99px; text-decoration:none;">Post ↗</a>
        </div>
      </div>
    </div>
    ` : activeRoute === 'calendar' ? `
    <div class="breadcrumb">
      <a href="/dashboard">← Back to Dashboard</a>
      <span>/</span>
      <span>Publishing Calendar</span>
    </div>

    <div class="subroute-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
        <div>
          <h2 style="font-size:18px; font-weight:700;">Scheduled Publishing Queue</h2>
          <p style="color:#6b7280; font-size:13.5px; margin-top:2px;">View and rearrange scheduled publication slots across all networks.</p>
        </div>
        <a href="/compose" class="btn-pill" style="font-size:12px;">+ Schedule New Post</a>
      </div>

      <div style="display:grid; gap:12px;">
        <div style="padding:16px; background:#f9fafb; border-radius:12px; border:1px solid #e5e7eb; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <b>Today, 16:30</b>
            <p style="margin:4px 0 0; color:#6b7280; font-size:13px;">"Automate your social presence across all platforms with one unified pilot..."</p>
          </div>
          <a href="/compose" class="btn-pill-secondary" style="font-size:12px;">Edit in Compose ↗</a>
        </div>
      </div>
    </div>
    ` : activeRoute === 'auto-reply' ? `
    <div class="breadcrumb">
      <a href="/dashboard">← Back to Dashboard</a>
      <span>/</span>
      <span>Auto-Reply Engine</span>
    </div>

    <div class="subroute-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
        <div>
          <h2 style="font-size:18px; font-weight:700;">AI Auto-Reply Automation Engine</h2>
          <p style="color:#6b7280; font-size:13.5px; margin-top:2px;">Automatically respond to post comments and incoming DMs according to your custom guidelines.</p>
        </div>
        <button class="btn-pill" onclick="alert('Rule builder opened');">+ New Rule</button>
      </div>

      <div style="padding:16px; background:#f9fafb; border-radius:12px; border:1px solid #e5e7eb;">
        <b>Rule 1: Inbound Lead Qualifier</b>
        <p style="color:#6b7280; margin:6px 0 0; font-size:13px;">Trigger: "how much", "pricing", "link" &bull; Action: Friendly DM with self-serve signup link &bull; Status: <span style="color:#10b981; font-weight:600;">Active</span></p>
      </div>
    </div>
    ` : `
    <div class="breadcrumb">
      <a href="/dashboard">← Back to Dashboard</a>
      <span>/</span>
      <span>Settings</span>
    </div>

    <div class="subroute-box">
      <h2 style="font-size:18px; font-weight:700; margin-bottom:4px;">Workspace &amp; Organization Settings</h2>
      <p style="color:#6b7280; font-size:13.5px; margin-bottom:20px;">Configure team seats, branding tone, and notification preferences.</p>
      <div style="max-width:440px; display:grid; gap:14px;">
        <label style="font-size:13px; font-weight:600; color:#111827;">Workspace Name:
          <input type="text" value="Echo Pro Team" style="width:100%; padding:10px 14px; border:1px solid #e5e7eb; border-radius:8px; margin-top:4px; font-family:inherit;">
        </label>
        <button class="btn-pill" style="align-self:flex-start; margin-top:8px;" onclick="alert('Settings saved!');">Save Settings</button>
      </div>
    </div>
    `}
  </div>
</div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const url = req.url || '/';
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
  });

  if (url.startsWith('/sign-up')) {
    res.end(getAuthHtml('sign-up'));
  } else if (url.startsWith('/sign-in')) {
    res.end(getAuthHtml('sign-in'));
  } else if (url.startsWith('/compose')) {
    res.end(getDashboardHtml('compose'));
  } else if (url.startsWith('/calendar')) {
    res.end(getDashboardHtml('calendar'));
  } else if (url.startsWith('/accounts')) {
    res.end(getDashboardHtml('accounts'));
  } else if (url.startsWith('/auto-reply')) {
    res.end(getDashboardHtml('auto-reply'));
  } else if (url.startsWith('/settings')) {
    res.end(getDashboardHtml('settings'));
  } else if (url.startsWith('/dashboard') || url.startsWith('/(dashboard)')) {
    res.end(getDashboardHtml('dashboard'));
  } else {
    res.end(getLandingHtml());
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Echo Landing Page preview running at http://localhost:${PORT}`);
});
