import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const tokens = {
  lavender: "#7C6FCD",
  lavenderLight: "#A89FD8",
  lavenderSoft: "rgba(124,111,205,0.12)",
  lavenderSoftSolid: "#EDE9F8",
  pastelPurple: "#C4B8EA",
  golden: "#F5C842",
  goldenSoft: "rgba(245,200,66,0.15)",
  goldenSoftSolid: "#FEF3C7",
  mint: "#6DC8A2",
  mintSoft: "rgba(109,200,162,0.15)",
  mintSoftSolid: "#D1F5E8",
  offWhite: "#FAF8F5",
  white: "#FFFFFF",
  charcoal: "#2D2B36",
  charcoalLight: "#5A5770",
  charcoalMid: "#8B88A0",
  border: "rgba(200,195,220,0.5)",
  borderLight: "rgba(220,215,235,0.4)",
  glass: "rgba(255,255,255,0.72)",
  glassStrong: "rgba(255,255,255,0.88)",
  glassDark: "rgba(255,255,255,0.5)",
  shadow: "rgba(124,111,205,0.12)",
  shadowDark: "rgba(45,43,54,0.07)",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body, #root {
    height: 100%;
  }
  
  body {
    font-family: 'DM Sans', sans-serif;
    background: #e8e4f4;
    color: ${tokens.charcoal};
    overflow-x: hidden;
    min-height: 100vh;
  }

  /* ── Gradient mesh background ── */
  .app-bg {
    min-height: 100vh;
    background:
      radial-gradient(ellipse at 0% 0%, rgba(180,170,230,0.55) 0%, transparent 55%),
      radial-gradient(ellipse at 100% 0%, rgba(160,220,200,0.40) 0%, transparent 50%),
      radial-gradient(ellipse at 100% 100%, rgba(245,200,160,0.35) 0%, transparent 50%),
      radial-gradient(ellipse at 0% 100%, rgba(200,185,240,0.45) 0%, transparent 50%),
      linear-gradient(135deg, #ddd8f0 0%, #e8f4f0 40%, #f0e8e0 70%, #e4dcf0 100%);
    position: relative;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(124,111,205,0.3); border-radius: 10px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(124,111,205,0.2); }
    50% { box-shadow: 0 0 0 10px rgba(124,111,205,0); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-12px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes bounceIn {
    0% { transform: scale(0.85); opacity: 0; }
    70% { transform: scale(1.03); }
    100% { transform: scale(1); opacity: 1; }
  }

  .fade-up { animation: fadeUp 0.5s ease forwards; }
  .slide-in { animation: slideIn 0.4s ease forwards; }
  .bounce-in { animation: bounceIn 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards; }

  /* ── Glassmorphism base ── */
  .glass {
    background: ${tokens.glass};
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.7);
  }

  .glass-strong {
    background: ${tokens.glassStrong};
    backdrop-filter: blur(28px);
    -webkit-backdrop-filter: blur(28px);
    border: 1px solid rgba(255,255,255,0.85);
  }

  /* ── Buttons ── */
  .mar-btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 11px 22px; border-radius: 12px; font-size: 14px;
    font-weight: 600; font-family: 'DM Sans', sans-serif;
    cursor: pointer; border: none; transition: all 0.2s ease;
    letter-spacing: -0.01em;
  }
  .mar-btn:hover { transform: translateY(-1px); }
  .mar-btn:active { transform: translateY(0); }
  .mar-btn-primary {
    background: ${tokens.lavender}; color: white;
    box-shadow: 0 4px 18px rgba(124,111,205,0.38);
  }
  .mar-btn-primary:hover { background: #6A5DC0; box-shadow: 0 6px 22px rgba(124,111,205,0.45); }
  .mar-btn-ghost {
    background: rgba(255,255,255,0.65);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: ${tokens.charcoal};
    border: 1.5px solid rgba(200,195,220,0.5) !important;
  }
  .mar-btn-ghost:hover { background: rgba(124,111,205,0.12); border-color: ${tokens.lavender} !important; }
  .mar-btn-golden {
    background: ${tokens.golden}; color: ${tokens.charcoal};
    box-shadow: 0 4px 14px rgba(245,200,66,0.35);
  }
  .mar-btn-golden:hover { background: #EDB830; }
  .mar-btn-sm { padding: 7px 14px; font-size: 13px; border-radius: 9px; }
  .mar-btn-icon { padding: 9px; border-radius: 10px; }

  /* ── Cards (glass) ── */
  .card {
    background: ${tokens.glass};
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 20px; padding: 24px;
    border: 1px solid rgba(255,255,255,0.75);
    box-shadow: 0 4px 24px rgba(100,90,160,0.08), 0 1px 4px rgba(100,90,160,0.06);
    transition: box-shadow 0.2s ease, transform 0.2s ease;
  }
  .card:hover {
    box-shadow: 0 8px 32px rgba(124,111,205,0.13), 0 2px 8px rgba(100,90,160,0.08);
  }

  /* ── Badges ── */
  .badge {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 10px; border-radius: 100px; font-size: 12px;
    font-weight: 600; letter-spacing: 0.01em;
  }
  .badge-purple { background: rgba(124,111,205,0.15); color: ${tokens.lavender}; border: 1px solid rgba(124,111,205,0.2); }
  .badge-gold { background: rgba(245,200,66,0.18); color: #9B7A00; border: 1px solid rgba(245,200,66,0.25); }
  .badge-mint { background: rgba(109,200,162,0.15); color: #1A7A55; border: 1px solid rgba(109,200,162,0.2); }
  .badge-red { background: rgba(239,68,68,0.1); color: #B91C1C; border: 1px solid rgba(239,68,68,0.15); }

  /* ── Inputs ── */
  .input-field {
    width: 100%; padding: 11px 14px; border-radius: 12px;
    border: 1.5px solid rgba(200,195,220,0.5); font-size: 14px;
    font-family: 'DM Sans', sans-serif; color: ${tokens.charcoal};
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .input-field:focus { border-color: ${tokens.lavender}; box-shadow: 0 0 0 3px rgba(124,111,205,0.12); }
  .input-field::placeholder { color: ${tokens.charcoalMid}; }

  .textarea-field {
    width: 100%; padding: 12px 14px; border-radius: 12px;
    border: 1.5px solid rgba(200,195,220,0.5); font-size: 14px;
    font-family: 'DM Sans', sans-serif; color: ${tokens.charcoal};
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    transition: border-color 0.2s;
    outline: none; resize: vertical; min-height: 80px;
  }
  .textarea-field:focus { border-color: ${tokens.lavender}; box-shadow: 0 0 0 3px rgba(124,111,205,0.12); }

  .select-field {
    width: 100%; padding: 11px 14px; border-radius: 12px;
    border: 1.5px solid rgba(200,195,220,0.5); font-size: 14px;
    font-family: 'DM Sans', sans-serif; color: ${tokens.charcoal};
    background: rgba(255,255,255,0.7);
    outline: none; cursor: pointer;
    appearance: none;
  }
  .select-field:focus { border-color: ${tokens.lavender}; }

  .label { font-size: 13px; font-weight: 600; color: ${tokens.charcoalLight}; margin-bottom: 6px; display: block; letter-spacing: 0.01em; }

  /* ── Stat card (glass) ── */
  .stat-card {
    background: ${tokens.glass};
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 18px; padding: 20px 24px;
    border: 1px solid rgba(255,255,255,0.75);
    box-shadow: 0 4px 18px rgba(100,90,160,0.08);
  }

  /* ── Chat bubbles ── */
  .ai-message {
    background: rgba(255,255,255,0.75);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-radius: 18px 18px 18px 4px; padding: 14px 18px;
    border: 1px solid rgba(255,255,255,0.8); max-width: 85%;
  }
  .user-message {
    background: linear-gradient(135deg, ${tokens.lavender}, #6355BE);
    color: white;
    border-radius: 18px 18px 4px 18px; padding: 14px 18px;
    max-width: 85%; margin-left: auto;
    box-shadow: 0 4px 14px rgba(124,111,205,0.3);
  }

  /* ── Sidebar nav items (glass) ── */
  .nav-item {
    display: flex; align-items: center; gap: 11px;
    padding: 10px 13px; border-radius: 12px; cursor: pointer;
    font-size: 14px; font-weight: 500; color: ${tokens.charcoalLight};
    transition: all 0.2s ease; text-decoration: none;
    border: 1px solid transparent; background: transparent;
    width: 100%; font-family: 'DM Sans', sans-serif;
  }
  .nav-item:hover {
    background: rgba(124,111,205,0.1);
    border-color: rgba(124,111,205,0.15);
    color: ${tokens.lavender};
  }
  .nav-item.active {
    background: rgba(124,111,205,0.14);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-color: rgba(124,111,205,0.22);
    color: ${tokens.lavender}; font-weight: 600;
    box-shadow: 0 2px 10px rgba(124,111,205,0.12);
  }

  /* ── Progress bar ── */
  .progress-bar {
    height: 7px; border-radius: 100px; background: rgba(200,195,220,0.3); overflow: hidden;
  }
  .progress-fill {
    height: 100%; border-radius: 100px;
    background: linear-gradient(90deg, ${tokens.lavender}, ${tokens.pastelPurple});
    transition: width 1s ease;
  }

  /* ── Glass tab buttons ── */
  .glass-tabs {
    background: rgba(255,255,255,0.45);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-radius: 13px; padding: 4px;
    border: 1px solid rgba(255,255,255,0.65);
    box-shadow: 0 2px 10px rgba(100,90,160,0.08);
    display: inline-flex;
  }
  .tab-btn {
    padding: 8px 16px; border-radius: 10px; font-size: 13px; font-weight: 600;
    cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s; color: ${tokens.charcoalMid}; background: transparent;
  }
  .tab-btn.active {
    background: rgba(255,255,255,0.9);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: ${tokens.lavender};
    box-shadow: 0 2px 10px rgba(100,90,160,0.12);
    border: 1px solid rgba(255,255,255,0.85);
  }
  .tab-btn:hover:not(.active) { color: ${tokens.charcoalLight}; background: rgba(255,255,255,0.3); }

  /* ── Platform tab buttons ── */
  .platform-tab {
    padding: 9px 18px; border-radius: 11px; font-size: 14px; font-weight: 600;
    cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all 0.2s;
    border: 1.5px solid rgba(200,195,220,0.4);
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: ${tokens.charcoalLight};
  }
  .platform-tab.active {
    background: rgba(124,111,205,0.14);
    border-color: rgba(124,111,205,0.3);
    color: ${tokens.lavender};
    box-shadow: 0 2px 10px rgba(124,111,205,0.14);
  }

  /* ── Content type buttons ── */
  .type-btn {
    padding: 8px 15px; border-radius: 10px;
    border: 1.5px solid rgba(200,195,220,0.4);
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    cursor: pointer; font-size: 13px; font-weight: 600;
    font-family: 'DM Sans', sans-serif; color: ${tokens.charcoalLight};
    transition: all 0.2s;
  }
  .type-btn.active {
    background: rgba(124,111,205,0.14);
    border-color: rgba(124,111,205,0.3);
    color: ${tokens.lavender};
  }

  /* ── Skeleton ── */
  .skeleton {
    background: linear-gradient(90deg, rgba(220,215,235,0.4) 25%, rgba(200,195,220,0.35) 50%, rgba(220,215,235,0.4) 75%);
    background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: 14px;
  }

  .notification-dot {
    width: 8px; height: 8px; background: ${tokens.golden};
    border-radius: 50%; border: 2px solid rgba(255,255,255,0.9);
    position: absolute; top: -2px; right: -2px;
  }

  .divider { height: 1px; background: rgba(200,195,220,0.3); margin: 16px 0; }
`;

// ─── DB (in-memory) ──────────────────────────────────────────────────────────
const DB = {
  user: { name: "Sarah Al-Hassan", email: "sarah@maretech.co", plan: "Growth", avatar: "SA", lang: "en" },
  business: {
    name: "Maré Boutique", industry: "Fashion & Lifestyle", products: "Women's fashion, accessories, perfumes",
    targetAudience: "Women 18–35, fashion-forward, Middle East & Gulf", brandVoice: "Elegant, warm, aspirational",
    competitors: "Zara, H&M, Local boutiques", goals: "Increase online sales 40%, Grow Instagram to 100K",
    instagram: "@mare.boutique", tiktok: "@mareboutique",
  },
  analytics: {
    instagram: { followers: 42800, followersGrowth: 12.4, engagement: 4.7, reach: 128400, posts: 284 },
    tiktok: { followers: 18200, followersGrowth: 34.1, engagement: 6.2, reach: 89700, views: 1240000 },
    topPosts: [
      { id: 1, type: "Reel", title: "New Collection Reveal", views: 48200, likes: 3200, saves: 890, platform: "Instagram" },
      { id: 2, type: "Comparison", title: "Style vs Budget", views: 62100, likes: 5100, saves: 1240, platform: "TikTok" },
      { id: 3, type: "Tutorial", title: "How to Style the Basics", views: 31400, likes: 2400, saves: 670, platform: "Instagram" },
    ],
    insights: [
      { icon: "trophy", text: "Comparison videos outperform educational videos by 43%", type: "win" },
      { icon: "clock", text: "Best posting time: 7–9 PM Gulf time (40% higher reach)", type: "win" },
      { icon: "trending-down", text: "Product-only photos get 62% less engagement than lifestyle shots", type: "loss" },
    ],
  },
  growthScore: 74,
  content: [
    { id: 1, title: "Summer Collection Launch", platform: "Instagram", status: "Published", date: "Jun 3", type: "Reel" },
    { id: 2, title: "Style vs Budget Comparison", platform: "TikTok", status: "Published", date: "Jun 5", type: "Video" },
    { id: 3, title: "Week Outfits Inspiration", platform: "Instagram", status: "Scheduled", date: "Jun 9", type: "Carousel" },
    { id: 4, title: "Behind The Brand Story", platform: "TikTok", status: "Draft", date: "Jun 12", type: "Video" },
    { id: 5, title: "Ramadan Collection Tease", platform: "Instagram", status: "Scheduled", date: "Jun 14", type: "Reel" },
  ],
  chatHistory: [
    { role: "assistant", text: "Hello Sarah! 👋 I've analyzed Maré Boutique's accounts. Comparison-style content is your strongest format. What would you like to work on today?" },
    { role: "user", text: "What content should I post this week?" },
    { role: "assistant", text: "Based on your analytics, here's my recommendation for this week:\n\n1. **Monday** — Comparison Reel: \"Expensive vs Affordable Outfit\" (your best-performing format)\n2. **Wednesday** — Carousel: 5 ways to style the summer collection\n3. **Friday** — Behind-the-scenes: your sourcing trip\n\nShould I write the scripts for any of these?" },
  ],
  planner: {
    week: [
      { day: "Mon", idea: "Expensive vs Affordable Outfit", platform: "TikTok", type: "Comparison" },
      { day: "Tue", idea: "Morning Routine with our accessories", platform: "Instagram", type: "Lifestyle" },
      { day: "Wed", idea: "5 Ways to Style the Basics", platform: "Instagram", type: "Carousel" },
      { day: "Thu", idea: "What's in my boutique bag?", platform: "TikTok", type: "Trending" },
      { day: "Fri", idea: "Behind the scenes: new arrivals", platform: "Instagram", type: "BTS" },
      { day: "Sat", idea: "Customer styling transformation", platform: "TikTok", type: "UGC" },
      { day: "Sun", idea: "Sunday Mood collection drop", platform: "Instagram", type: "Product" },
    ],
  },
};

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor" }: { name: string; size?: number; color?: string }) => {
  const icons: Record<string, JSX.Element> = {
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>,
    chat: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    analytics: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    profile: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    instagram: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
    tiktok: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.77 1.52V6.74a4.85 4.85 0 0 1-1-.05z"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    ai: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="10" r="1" fill={color}/><circle cx="15" cy="10" r="1" fill={color}/></svg>,
    copy: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
    trophy: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2"/><path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2"/><path d="M6 3h12v8a6 6 0 0 1-12 0V3z"/><path d="M12 17v4"/><path d="M8 21h8"/></svg>,
    clock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    "trending-down": <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>,
    users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    play: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill={color} stroke="none"/></svg>,
    store: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    lock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    rocket: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>,
    bot: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M12 11V5"/><circle cx="12" cy="4" r="1" fill={color}/><path d="M8 15h.01M16 15h.01"/><path d="M6 11V9a6 6 0 0 1 12 0v2"/></svg>,
    pen: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
    target: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill={color}/></svg>,
    film: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>,
    megaphone: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>,
    hash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>,
    bag: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
    "bar-chart": <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    image: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5" fill={color}/><polyline points="21 15 16 10 5 21"/></svg>,
    music: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  };
  return icons[name] || null;
};

// ─── MINI CHART ──────────────────────────────────────────────────────────────
const SparkLine = ({ data, color = tokens.lavender, height = 40 }: { data: number[]; color?: string; height?: number }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = height - ((v - min) / (max - min || 1)) * (height - 6) - 3;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 100 ${height}`} style={{ width: "100%", height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`g${color.replace(/[^a-z0-9]/gi,"")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${pts} 100,${height}`} fill={`url(#g${color.replace(/[^a-z0-9]/gi,"")})`}/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// ─── DONUT CHART ─────────────────────────────────────────────────────────────
const DonutChart = ({ value, size = 80, color = tokens.lavender }: { value: number; size?: number; color?: string }) => {
  const r = 30, circ = 2 * Math.PI * r;
  const fill = (value / 100) * circ;
  return (
    <svg width={size} height={size} viewBox="0 0 70 70">
      <circle cx="35" cy="35" r={r} fill="none" stroke="rgba(200,195,220,0.3)" strokeWidth="8"/>
      <circle cx="35" cy="35" r={r} fill="none" stroke={color} strokeWidth="8"
        strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
        transform="rotate(-90 35 35)" style={{ transition: "stroke-dasharray 1s ease" }}/>
      <text x="35" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill={tokens.charcoal} fontFamily="DM Sans">{value}%</text>
    </svg>
  );
};

// ─── BAR CHART ───────────────────────────────────────────────────────────────
const BarChart = ({ data, colors }: { data: { label: string; value: number; label2?: string }[]; colors?: string[] }) => {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 100, padding: "0 4px" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: tokens.charcoalMid }}>{d.label2 || ""}</div>
          <div style={{ width: "100%", height: 80, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div style={{
              width: "100%", borderRadius: "6px 6px 0 0",
              background: colors?.[i] || tokens.lavender,
              height: `${(d.value / max) * 100}%`,
              opacity: 0.85, transition: "height 1s ease",
              minHeight: 4,
            }}/>
          </div>
          <div style={{ fontSize: 11, color: tokens.charcoalMid, fontWeight: 500 }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
};

// ─── AUTH PAGE ───────────────────────────────────────────────────────────────
const AuthPage = ({ onLogin }: { onLogin: () => void }) => {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };

  return (
    <div className="app-bg" style={{ minHeight: "100vh", display: "flex" }}>
      {/* Left Panel */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        padding: "60px",
        background: "linear-gradient(160deg, rgba(124,111,205,0.85) 0%, rgba(90,75,170,0.9) 100%)",
        backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)",
        position: "relative", overflow: "hidden",
        borderRight: "1px solid rgba(255,255,255,0.15)",
      }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }}/>
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }}/>
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", color: "white" }}>
          <div style={{ fontSize: 42, fontFamily: "'Playfair Display', serif", fontWeight: 700, marginBottom: 16 }}>Mār AI</div>
          <div style={{ fontSize: 18, opacity: 0.85, lineHeight: 1.6, marginBottom: 40, maxWidth: 320 }}>
            Your AI Marketing Operating System for modern business owners
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: "bar-chart", text: "Analyze your social media performance" },
              { icon: "pen", text: "Generate content in seconds" },
              { icon: "rocket", text: "Build complete marketing strategies" },
            ].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 14, padding: "12px 18px", textAlign: "left" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={f.icon} size={18} color="white"/>
                </div>
                <span style={{ fontSize: 14, opacity: 0.9 }}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ width: "100%", maxWidth: 400 }} className="bounce-in">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 28, fontFamily: "'Playfair Display', serif", fontWeight: 700, color: tokens.charcoal, marginBottom: 6 }}>
              {tab === "login" ? "Welcome back" : "Get started free"}
            </div>
            <div style={{ fontSize: 14, color: tokens.charcoalMid }}>
              {tab === "login" ? "Sign in to your Mār AI dashboard" : "Create your account in 30 seconds"}
            </div>
          </div>

          <div className="glass-tabs" style={{ display: "flex", marginBottom: 28, width: "100%" }}>
            {["login", "register"].map(t => (
              <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`}
                style={{ flex: 1, padding: "9px" }}
                onClick={() => setTab(t)}>
                {t === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {tab === "register" && (
              <div>
                <label className="label">Full Name</label>
                <input className="input-field" placeholder="Sarah Al-Hassan" value={name} onChange={e => setName(e.target.value)}/>
              </div>
            )}
            <div>
              <label className="label">Email Address</label>
              <input className="input-field" type="email" placeholder="you@business.com" value={email} onChange={e => setEmail(e.target.value)}/>
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input-field" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)}/>
            </div>

            {tab === "login" && (
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: 13, color: tokens.lavender, cursor: "pointer", fontWeight: 600 }}>Forgot password?</span>
              </div>
            )}

            <button className="mar-btn mar-btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15, marginTop: 4 }} onClick={handleSubmit}>
              {loading ? <span style={{ display: "inline-block", width: 18, height: 18, border: "2.5px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}/> : tab === "login" ? "Sign In" : "Create Account"}
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: "rgba(200,195,220,0.4)" }}/>
              <span style={{ fontSize: 12, color: tokens.charcoalMid, fontWeight: 500 }}>or continue with</span>
              <div style={{ flex: 1, height: 1, background: "rgba(200,195,220,0.4)" }}/>
            </div>

            <button style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", padding: "12px", borderRadius: 12, border: "1.5px solid rgba(200,195,220,0.5)", background: "rgba(255,255,255,0.75)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", cursor: "pointer", fontSize: 14, fontWeight: 600, color: tokens.charcoal, fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(124,111,205,0.08)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.75)")}>
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
const Sidebar = ({ active, setActive, lang, setLang }: { active: string; setActive: (s: string) => void; lang: string; setLang: (l: string) => void }) => {
  const navItems = [
    { id: "dashboard", icon: "dashboard", label: lang === "ar" ? "لوحة التحكم" : "Dashboard" },
    { id: "chat", icon: "chat", label: lang === "ar" ? "مستشار AI" : "AI Chat" },
    { id: "planner", icon: "calendar", label: lang === "ar" ? "مخطط المحتوى" : "Content Planner" },
    { id: "generator", icon: "edit", label: lang === "ar" ? "منشئ المحتوى" : "Content Generator" },
    { id: "analytics", icon: "analytics", label: lang === "ar" ? "التحليلات" : "Analytics" },
    { id: "business", icon: "profile", label: lang === "ar" ? "ملف الأعمال" : "Business Profile" },
    { id: "settings", icon: "settings", label: lang === "ar" ? "الإعدادات" : "Settings" },
  ];

  return (
    <div style={{
      width: 240, minHeight: "100vh",
      background: "rgba(255,255,255,0.55)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      borderRight: "1px solid rgba(255,255,255,0.7)",
      display: "flex", flexDirection: "column", padding: "20px 14px",
      position: "fixed", top: 0, left: lang === "ar" ? "auto" : 0, right: lang === "ar" ? 0 : "auto",
      zIndex: 100,
      boxShadow: "2px 0 24px rgba(100,90,160,0.07)",
    }}>
      {/* Logo */}
      <div style={{ padding: "8px 10px 24px", borderBottom: "1px solid rgba(200,195,220,0.3)", marginBottom: 16 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: tokens.lavender, letterSpacing: "-0.02em" }}>
          Mār <span style={{ color: tokens.golden }}>AI</span>
        </div>
        <div style={{ fontSize: 11, color: tokens.charcoalMid, fontWeight: 500, marginTop: 2 }}>Marketing Operating System</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
        {navItems.map(item => (
          <button key={item.id}
            className={`nav-item ${active === item.id ? "active" : ""}`}
            onClick={() => setActive(item.id)}>
            <Icon name={item.icon} size={17}/>
            {item.label}
            {item.id === "chat" && <span style={{ marginLeft: "auto", background: tokens.golden, color: tokens.charcoal, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 100 }}>AI</span>}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: "1px solid rgba(200,195,220,0.3)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        <button onClick={() => setLang(lang === "en" ? "ar" : "en")}
          style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, border: "1px solid rgba(200,195,220,0.4)", background: "rgba(255,255,255,0.5)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", cursor: "pointer", fontSize: 13, fontWeight: 600, color: tokens.charcoalLight, fontFamily: "'DM Sans', sans-serif" }}>
          <Icon name="globe" size={15}/>
          {lang === "en" ? "العربية" : "English"}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "rgba(124,111,205,0.1)", border: "1px solid rgba(124,111,205,0.18)" }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${tokens.lavender}, ${tokens.pastelPurple})`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>SA</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Sarah Al-Hassan</div>
            <div style={{ fontSize: 11, color: tokens.lavender, fontWeight: 600 }}>Growth Plan</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── TOPBAR ──────────────────────────────────────────────────────────────────
const Topbar = ({ title, subtitle, lang }: { title: string; subtitle?: string; lang: string }) => (
  <div style={{
    height: 64,
    background: "rgba(255,255,255,0.6)",
    backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.7)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 28px", position: "sticky", top: 0, zIndex: 50,
    boxShadow: "0 1px 12px rgba(100,90,160,0.07)",
  }}>
    <div>
      <div style={{ fontSize: 17, fontWeight: 700, color: tokens.charcoal, letterSpacing: "-0.02em" }}>{title}</div>
      {subtitle && <div style={{ fontSize: 12, color: tokens.charcoalMid }}>{subtitle}</div>}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ position: "relative" }}>
        <button style={{ padding: "8px", borderRadius: 11, border: "1px solid rgba(200,195,220,0.4)", background: "rgba(255,255,255,0.65)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", cursor: "pointer" }}>
          <Icon name="bell" size={17} color={tokens.charcoalLight}/>
        </button>
        <div className="notification-dot"/>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(124,111,205,0.1)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", border: "1px solid rgba(124,111,205,0.18)", borderRadius: 12, padding: "7px 14px" }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${tokens.lavender}, ${tokens.pastelPurple})`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 700 }}>SA</div>
        <span style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal }}>Sarah</span>
      </div>
    </div>
  </div>
);

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
const Dashboard = ({ lang }: { lang: string }) => {
  const isAr = lang === "ar";
  const sparkData = [42, 48, 44, 52, 58, 55, 62, 68, 65, 71, 74, 78];

  return (
    <div style={{ padding: "28px 28px 40px" }} className="fade-up">
      {/* Growth Score */}
      <div style={{ background: "linear-gradient(135deg, rgba(124,111,205,0.92) 0%, rgba(90,75,170,0.95) 100%)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderRadius: 24, padding: "28px 32px", marginBottom: 24, color: "white", position: "relative", overflow: "hidden", border: "1px solid rgba(255,255,255,0.2)", boxShadow: "0 8px 32px rgba(124,111,205,0.3)" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }}/>
        <div style={{ position: "absolute", bottom: -60, right: 80, width: 250, height: 250, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }}/>
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div style={{ fontSize: 13, opacity: 0.75, fontWeight: 500, marginBottom: 6 }}>{isAr ? "نقاط النمو" : "Growth Score"}</div>
            <div style={{ fontSize: 52, fontWeight: 700, fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>74 <span style={{ fontSize: 22, opacity: 0.7 }}>/100</span></div>
            <div style={{ marginTop: 10, fontSize: 13, opacity: 0.8 }}>📈 {isAr ? "ارتفع 8 نقاط هذا الشهر" : "Up 8 points this month"}</div>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: isAr ? "متابعو IG" : "IG Followers", value: "42.8K", change: "+12.4%" },
              { label: isAr ? "متابعو TT" : "TT Followers", value: "18.2K", change: "+34.1%" },
              { label: isAr ? "التفاعل" : "Engagement", value: "4.7%", change: "+0.8%" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 3 }}>{s.label}</div>
                <div style={{ fontSize: 12, background: "rgba(255,255,255,0.18)", borderRadius: 100, padding: "2px 8px", fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)" }}>{s.change}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 20, height: 50 }}>
          <SparkLine data={sparkData} color="rgba(255,255,255,0.6)" height={50}/>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: isAr ? "إجمالي الوصول" : "Total Reach", value: "218K", sub: isAr ? "هذا الشهر" : "This month", color: tokens.lavender, icon: "trending" },
          { label: isAr ? "المحتوى المنشور" : "Published Content", value: "12", sub: isAr ? "هذا الأسبوع" : "This week", color: tokens.mint, icon: "edit" },
          { label: isAr ? "معدل الحفظ" : "Save Rate", value: "3.2%", sub: isAr ? "أعلى من المتوسط" : "Above average", color: tokens.golden, icon: "star" },
          { label: isAr ? "الإيرادات المُقدّرة" : "Est. Revenue Impact", value: "+18%", sub: isAr ? "من المحتوى" : "From content", color: "#E87C7C", icon: "zap" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: s.color + "22", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={17} color={s.color}/>
              </div>
              <span style={{ fontSize: 11, color: tokens.mint, fontWeight: 700, background: "rgba(109,200,162,0.15)", padding: "3px 8px", borderRadius: 100, border: "1px solid rgba(109,200,162,0.2)" }}>↑</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: tokens.charcoal, fontFamily: "'Playfair Display', serif", letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal, marginTop: 2 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: tokens.charcoalMid, marginTop: 2 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Middle Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20, marginBottom: 24 }}>
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(245,200,66,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="zap" size={16} color={tokens.golden}/>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal }}>{isAr ? "توصيات الذكاء الاصطناعي" : "AI Recommendations"}</div>
                <div style={{ fontSize: 12, color: tokens.charcoalMid }}>{isAr ? "مبنية على أداء حساباتك" : "Based on your account performance"}</div>
              </div>
            </div>
            <span className="badge badge-gold">3 {isAr ? "جديد" : "New"}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {DB.analytics.insights.map((ins, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 15px", borderRadius: 14, background: ins.type === "win" ? "rgba(109,200,162,0.1)" : "rgba(239,68,68,0.07)", border: `1px solid ${ins.type === "win" ? "rgba(109,200,162,0.2)" : "rgba(239,68,68,0.12)"}` }}>
                <div style={{ width: 30, height: 30, borderRadius: 9, background: ins.type === "win" ? "rgba(109,200,162,0.2)" : "rgba(239,68,68,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={ins.icon} size={15} color={ins.type === "win" ? tokens.mint : "#E87C7C"}/>
                </div>
                <p style={{ fontSize: 13, color: tokens.charcoal, lineHeight: 1.5, fontWeight: 500 }}>{ins.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 16 }}>{isAr ? "أفضل المنشورات" : "Top Posts"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {DB.analytics.topPosts.map((p, i) => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 13px", borderRadius: 13, background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: i === 0 ? "rgba(245,200,66,0.25)" : i === 1 ? "rgba(200,195,220,0.3)" : "rgba(205,140,60,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, flexShrink: 0, color: i === 0 ? "#9B7A00" : i === 1 ? tokens.charcoalLight : "#8B5E20", fontFamily: "'DM Sans', sans-serif" }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: tokens.charcoalMid }}>{p.platform} · {p.type}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: tokens.charcoal }}>{(p.views / 1000).toFixed(1)}K</div>
                  <div style={{ fontSize: 11, color: tokens.charcoalMid }}>{isAr ? "مشاهدة" : "views"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Content */}
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal }}>{isAr ? "المحتوى الأخير" : "Recent Content"}</div>
          <span className="badge badge-purple">{DB.content.length} {isAr ? "قطعة" : "pieces"}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {DB.content.map(c => (
            <div key={c.id} style={{ padding: "14px", borderRadius: 14, background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: c.platform === "Instagram" ? "#E1306C" : "#333", marginBottom: 6 }}>
                <Icon name={c.platform === "Instagram" ? "instagram" : "tiktok"} size={11} color={c.platform === "Instagram" ? "#E1306C" : "#333"}/> {c.platform}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal, lineHeight: 1.4, marginBottom: 8 }}>{c.title}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11, color: tokens.charcoalMid }}>{c.date}</span>
                <span className={`badge ${c.status === "Published" ? "badge-mint" : c.status === "Scheduled" ? "badge-purple" : "badge-gold"}`} style={{ fontSize: 10, padding: "2px 7px" }}>{c.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── AI CHAT ─────────────────────────────────────────────────────────────────
const AiChat = ({ lang }: { lang: string }) => {
  const isAr = lang === "ar";
  const [messages, setMessages] = useState(DB.chatHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const suggestions = isAr
    ? ["اكتب لي سكريبت ريل", "ما أفضل وقت للنشر؟", "ساعدني في إطلاق منتج", "حلل أداء حسابي"]
    : ["Write me a Reel script", "Best time to post?", "Help me launch a product", "Analyze my account"];

  const sendMessage = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages(m => [...m, { role: "user", text: msg }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const responses: Record<string, string> = {
        "Write me a Reel script": "🎬 **Reel Script for Maré Boutique:**\n\n**Hook (0–3s):** \"POV: You found the outfit that changes everything…\"\n\n**Body (3–25s):** Show the item from flat lay → styled look → street style. Add trending audio.\n\n**CTA (25–30s):** \"Link in bio — only 5 left!\"\n\n💡 *Use warm tones and Arabic text overlay for Gulf audience engagement.*",
        "Best time to post?": "⏰ **Best Posting Times for Maré Boutique:**\n\n**Instagram:** 7–9 PM GST (40% higher reach)\n**TikTok:** 8–10 PM GST + 12–2 PM lunch break\n\n📅 Avoid: Friday mornings (lowest engagement in your data)\n\nYour current schedule misses the 8 PM peak. Want me to update your content calendar?",
        "Help me launch a product": "🚀 **Product Launch Strategy for Maré Boutique:**\n\n**Week 1:** Tease (blur the product, build suspense)\n**Week 2:** Countdown + waitlist\n**Week 3:** Launch day — 3 posts + Stories\n**Week 4:** Social proof + UGC\n\nShall I write the full content calendar for your next launch?",
        "Analyze my account": "📊 **Account Analysis — Maré Boutique:**\n\n✅ **Strengths:** Comparison content, lifestyle reels, evening posts\n⚠️ **Gaps:** Product-only photos (-62% engagement), inconsistent posting\n\n🎯 **Top Opportunity:** TikTok is growing 34% MoM — prioritize it more!\n\nGrowth score: **74/100** (+8 this month)",
      };
      const reply = responses[msg] || `Great question! Based on Maré Boutique's profile and your ${DB.analytics.instagram.followers.toLocaleString()} Instagram followers, here's my strategic recommendation:\n\nYour comparison-style content consistently drives 43% more engagement. I recommend doubling down on that format this week while testing one new format: customer transformation stories.\n\nWould you like me to create a specific content plan?`;
      setMessages(m => [...m, { role: "assistant", text: reply }]);
      setLoading(false);
    }, 1800);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
      <div style={{ padding: "16px 24px", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 42, height: 42, borderRadius: 13, background: `linear-gradient(135deg, ${tokens.lavender}, ${tokens.pastelPurple})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(124,111,205,0.3)" }}>
          <Icon name="ai" size={20} color="white"/>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal }}>{isAr ? "مستشار التسويق AI" : "AI Marketing Consultant"}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: tokens.mint }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: tokens.mint, animation: "pulse-glow 2s infinite" }}/>
            {isAr ? "نشط — يتذكر ملف أعمالك" : "Active — remembers your business profile"}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", animation: "fadeUp 0.3s ease" }}>
            {m.role === "assistant" && (
              <div style={{ width: 32, height: 32, borderRadius: 10, background: `linear-gradient(135deg, ${tokens.lavender}, ${tokens.pastelPurple})`, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 10, flexShrink: 0, alignSelf: "flex-end", boxShadow: "0 4px 10px rgba(124,111,205,0.25)" }}>
                <Icon name="ai" size={15} color="white"/>
              </div>
            )}
            <div className={m.role === "assistant" ? "ai-message" : "user-message"}>
              <p style={{ fontSize: 14, lineHeight: 1.65, whiteSpace: "pre-line", fontWeight: 400 }}>{m.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: `linear-gradient(135deg, ${tokens.lavender}, ${tokens.pastelPurple})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(124,111,205,0.25)" }}>
              <Icon name="ai" size={15} color="white"/>
            </div>
            <div className="ai-message" style={{ display: "flex", gap: 5, alignItems: "center" }}>
              {[0, 1, 2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: tokens.lavender, opacity: 0.6, animation: `pulse-glow 1.2s ${i * 0.2}s infinite` }}/>)}
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      <div style={{ padding: "12px 24px 0", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", display: "flex", gap: 8, flexWrap: "wrap" }}>
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => sendMessage(s)}
            style={{ padding: "7px 13px", borderRadius: 100, border: "1.5px solid rgba(200,195,220,0.45)", background: "rgba(255,255,255,0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", cursor: "pointer", fontSize: 12, fontWeight: 600, color: tokens.charcoalLight, fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget.style.background = "rgba(124,111,205,0.12)"); (e.currentTarget.style.borderColor = "rgba(124,111,205,0.3)"); (e.currentTarget.style.color = tokens.lavender); }}
            onMouseLeave={e => { (e.currentTarget.style.background = "rgba(255,255,255,0.7)"); (e.currentTarget.style.borderColor = "rgba(200,195,220,0.45)"); (e.currentTarget.style.color = tokens.charcoalLight); }}>
            {s}
          </button>
        ))}
      </div>

      <div style={{ padding: "12px 24px 20px", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.5)" }}>
        <div style={{ display: "flex", gap: 10, background: "rgba(255,255,255,0.65)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", borderRadius: 16, padding: "8px 8px 8px 16px", border: "1px solid rgba(200,195,220,0.4)" }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
            placeholder={isAr ? "اسألني أي شيء عن تسويقك..." : "Ask me anything about your marketing..."}
            style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: 14, fontFamily: "'DM Sans', sans-serif", color: tokens.charcoal }}/>
          <button className="mar-btn mar-btn-primary mar-btn-icon" onClick={() => sendMessage()} style={{ borderRadius: 11 }}>
            <Icon name="send" size={16} color="white"/>
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── CONTENT PLANNER ─────────────────────────────────────────────────────────
const ContentPlanner = ({ lang }: { lang: string }) => {
  const isAr = lang === "ar";
  const [view, setView] = useState("week");
  const platformColors: Record<string, string> = { Instagram: "#E1306C", TikTok: "#333" };

  return (
    <div style={{ padding: "28px 28px 40px" }} className="fade-up">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: tokens.charcoal }}>{isAr ? "مخطط المحتوى الأسبوعي" : "Weekly Content Planner"}</div>
          <div style={{ fontSize: 13, color: tokens.charcoalMid, marginTop: 3 }}>{isAr ? "خطة ذكية مبنية على تحليل حساباتك" : "AI-generated plan based on your account analytics"}</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div className="glass-tabs">
            {["week", "month"].map(v => (
              <button key={v} className={`tab-btn ${view === v ? "active" : ""}`} onClick={() => setView(v)}>
                {v === "week" ? (isAr ? "أسبوع" : "Week") : (isAr ? "شهر" : "Month")}
              </button>
            ))}
          </div>
          <button className="mar-btn mar-btn-primary mar-btn-sm">
            <Icon name="zap" size={14} color="white"/>
            {isAr ? "إنشاء خطة جديدة" : "Generate New Plan"}
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12, marginBottom: 28 }}>
        {DB.planner.week.map((day, i) => (
          <div key={i} className="card" style={{ padding: "16px", cursor: "pointer" }}
            onMouseEnter={e => { (e.currentTarget.style.borderColor = "rgba(124,111,205,0.3)"); (e.currentTarget.style.transform = "translateY(-2px)"); }}
            onMouseLeave={e => { (e.currentTarget.style.borderColor = "rgba(255,255,255,0.75)"); (e.currentTarget.style.transform = "translateY(0)"); }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: tokens.charcoalMid, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>{day.day}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 700, color: platformColors[day.platform] || tokens.lavender, marginBottom: 7 }}>
              <Icon name={day.platform === "Instagram" ? "instagram" : "tiktok"} size={10} color={platformColors[day.platform] || tokens.lavender}/> {day.platform}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: tokens.charcoal, lineHeight: 1.4, marginBottom: 8 }}>{day.idea}</div>
            <div style={{ fontSize: 10, fontWeight: 600, background: "rgba(124,111,205,0.12)", color: tokens.lavender, padding: "3px 8px", borderRadius: 100, display: "inline-block", border: "1px solid rgba(124,111,205,0.18)" }}>{day.type}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal }}>{isAr ? "قائمة انتظار المحتوى" : "Content Queue"}</div>
          <button className="mar-btn mar-btn-ghost mar-btn-sm">
            <Icon name="plus" size={14}/> {isAr ? "إضافة" : "Add"}
          </button>
        </div>
        {DB.content.map((c, i) => (
          <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 0", borderBottom: i < DB.content.length - 1 ? "1px solid rgba(200,195,220,0.2)" : "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: c.platform === "Instagram" ? "rgba(225,48,108,0.1)" : "rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon name={c.platform === "Instagram" ? "instagram" : "tiktok"} size={17} color={c.platform === "Instagram" ? "#E1306C" : "#333"}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: tokens.charcoal }}>{c.title}</div>
              <div style={{ fontSize: 12, color: tokens.charcoalMid }}>{c.platform} · {c.type} · {c.date}</div>
            </div>
            <span className={`badge ${c.status === "Published" ? "badge-mint" : c.status === "Scheduled" ? "badge-purple" : "badge-gold"}`}>{c.status}</span>
            <button style={{ padding: "7px 13px", borderRadius: 9, border: "1px solid rgba(200,195,220,0.4)", background: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 12, fontWeight: 600, color: tokens.charcoalLight, fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
              {isAr ? "تعديل" : "Edit"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── CONTENT GENERATOR ───────────────────────────────────────────────────────
const ContentGenerator = ({ lang }: { lang: string }) => {
  const isAr = lang === "ar";
  const [platform, setPlatform] = useState("Instagram");
  const [contentType, setContentType] = useState("Reel");
  const [topic, setTopic] = useState("");
  const [goal, setGoal] = useState("Increase Sales");
  const [generated, setGenerated] = useState<Record<string, string> | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");

  const generate = () => {
    if (!topic.trim()) return;
    setLoading(true);
    setGenerated(null);
    setTimeout(() => {
      setGenerated({
        title: `${topic} — ${platform} ${contentType}`,
        hook: platform === "TikTok" ? `POV: You're watching someone transform their entire wardrobe for under 500 SAR...` : `The styling secret no one is talking about (but everyone needs to know) 👇`,
        script: `[0–3s] Open with the hook text on screen + trending audio\n[3–15s] Show the product/outfit from multiple angles with smooth transitions\n[15–25s] Demonstrate the benefit: "before vs after" moment\n[25–30s] Close-up of the product + your logo fade in`,
        caption: `Your next favorite outfit just dropped ✨\n\nWe know you've been waiting for this — and it's finally here.\n\n🛒 Shop now → Link in bio\n⏰ Limited stock — don't wait!\n\n${isAr ? "#عبايات #موضة #ستايل" : "#fashion #ootd #boutique #style"}`,
        cta: platform === "TikTok" ? "Follow for more styling tips!" : "Save this for your next shopping spree! 🛍️",
        hashtags: "#MareBoutique #FashionArabia #StyleGoals #OOTD #BoutiqueLife #GulfFashion",
      });
      setLoading(false);
    }, 2000);
  };

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(""), 2000);
    });
  };

  return (
    <div style={{ padding: "28px 28px 40px" }} className="fade-up">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 24 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: tokens.charcoal, marginBottom: 6 }}>{isAr ? "منشئ المحتوى AI" : "AI Content Generator"}</div>
          <div style={{ fontSize: 13, color: tokens.charcoalMid, marginBottom: 24 }}>{isAr ? "اكتب فكرة واحدة، احصل على محتوى كامل" : "One idea, complete content package"}</div>

          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <label className="label">{isAr ? "المنصة" : "Platform"}</label>
              <div style={{ display: "flex", gap: 10 }}>
                {["Instagram", "TikTok"].map(p => (
                  <button key={p} onClick={() => setPlatform(p)}
                    className={`platform-tab ${platform === p ? "active" : ""}`}
                    style={{ flex: 1, justifyContent: "center", display: "flex", alignItems: "center", gap: 7 }}>
                    <Icon name={p === "Instagram" ? "instagram" : "tiktok"} size={14} color={p === "Instagram" ? "#E1306C" : "#333"}/> {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">{isAr ? "نوع المحتوى" : "Content Type"}</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Reel", "Carousel", "Story", "Short"].map(t => (
                  <button key={t} onClick={() => setContentType(t)}
                    className={`type-btn ${contentType === t ? "active" : ""}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">{isAr ? "الهدف التسويقي" : "Marketing Goal"}</label>
              <select className="select-field" value={goal} onChange={e => setGoal(e.target.value)}>
                {["Increase Sales", "Increase Followers", "Product Launch", "Brand Awareness", "Engagement"].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>

            <div>
              <label className="label">{isAr ? "الفكرة أو الموضوع" : "Content Idea or Topic"}</label>
              <textarea className="textarea-field" placeholder={isAr ? "مثال: إطلاق مجموعة الصيف الجديدة..." : "e.g., Launch summer collection, Show styling tips..."}
                value={topic} onChange={e => setTopic(e.target.value)} rows={3}/>
            </div>

            <button className="mar-btn mar-btn-primary" onClick={generate} disabled={loading}
              style={{ width: "100%", justifyContent: "center", padding: "13px", fontSize: 15 }}>
              {loading
                ? <><span style={{ display: "inline-block", width: 17, height: 17, border: "2.5px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}/> {isAr ? "يتم الإنشاء..." : "Generating..."}</>
                : <><Icon name="zap" size={16} color="white"/> {isAr ? "إنشاء المحتوى" : "Generate Content"}</>}
            </button>
          </div>
        </div>

        <div>
          {!generated && !loading && (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
              <div style={{ width: 70, height: 70, borderRadius: 20, background: "rgba(124,111,205,0.12)", border: "1px solid rgba(124,111,205,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="edit" size={30} color={tokens.lavender}/>
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: tokens.charcoalLight }}>{isAr ? "أدخل فكرتك وانتظر السحر" : "Enter your idea and watch the magic"}</div>
              <div style={{ fontSize: 13, color: tokens.charcoalMid, textAlign: "center", maxWidth: 260 }}>{isAr ? "سيقوم AI بكتابة الهوك والسكريبت والكابشن والهاشتاقات" : "AI will write the hook, script, caption, CTA and hashtags"}</div>
            </div>
          )}

          {loading && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[80, 120, 200, 60, 100].map((h, i) => <div key={i} className="skeleton" style={{ height: h }}/>)}
            </div>
          )}

          {generated && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }} className="fade-up">
              {[
                { key: "hook", label: isAr ? "الهوك" : "Hook", icon: "target", value: generated.hook },
                { key: "script", label: isAr ? "السكريبت" : "Script", icon: "film", value: generated.script },
                { key: "caption", label: isAr ? "الكابشن" : "Caption", icon: "pen", value: generated.caption },
                { key: "cta", label: "CTA", icon: "megaphone", value: generated.cta },
                { key: "hashtags", label: "Hashtags", icon: "hash", value: generated.hashtags },
              ].map(item => (
                <div key={item.key} className="card" style={{ padding: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <div style={{ width: 26, height: 26, borderRadius: 8, background: "rgba(124,111,205,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon name={item.icon} size={13} color={tokens.lavender}/>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: tokens.charcoal }}>{item.label}</span>
                    </div>
                    <button onClick={() => copy(item.value, item.key)}
                      style={{ padding: "5px 10px", borderRadius: 8, border: "1px solid rgba(200,195,220,0.4)", background: copied === item.key ? "rgba(109,200,162,0.15)" : "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 12, fontWeight: 600, color: copied === item.key ? tokens.mint : tokens.charcoalMid, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 5, backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
                      {copied === item.key ? <><Icon name="check" size={12} color={tokens.mint}/> Copied!</> : <><Icon name="copy" size={12}/> Copy</>}
                    </button>
                  </div>
                  <p style={{ fontSize: 13, color: tokens.charcoal, lineHeight: 1.65, whiteSpace: "pre-line" }}>{item.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── ANALYTICS ───────────────────────────────────────────────────────────────
const Analytics = ({ lang }: { lang: string }) => {
  const isAr = lang === "ar";
  const [platform, setPlatform] = useState("all");

  const barData = [
    { label: "Mon", value: 12400 }, { label: "Tue", value: 8200 }, { label: "Wed", value: 19800 },
    { label: "Thu", value: 14300 }, { label: "Fri", value: 22100 }, { label: "Sat", value: 31200 }, { label: "Sun", value: 18700 },
  ];

  return (
    <div style={{ padding: "28px 28px 40px" }} className="fade-up">
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        {[
          { id: "all", label: isAr ? "الكل" : "All Platforms" },
          { id: "instagram", label: "Instagram" },
          { id: "tiktok", label: "TikTok" },
        ].map(p => (
          <button key={p.id} onClick={() => setPlatform(p.id)}
            className={`platform-tab ${platform === p.id ? "active" : ""}`}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: isAr ? "إجمالي المتابعين" : "Total Followers", value: "61K", change: "+18.2%", icon: "users", color: tokens.lavender },
          { label: isAr ? "إجمالي الوصول" : "Total Reach", value: "218K", change: "+24%", icon: "globe", color: tokens.mint },
          { label: isAr ? "معدل التفاعل" : "Avg. Engagement", value: "5.4%", change: "+0.7%", icon: "heart", color: "#E87C7C" },
          { label: isAr ? "إجمالي المشاهدات" : "Video Views", value: "1.24M", change: "+41%", icon: "play", color: tokens.golden },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ width: 40, height: 40, borderRadius: 12, background: `${s.color}1A`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
              <Icon name={s.icon} size={20} color={s.color}/>
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: tokens.charcoal, letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal, marginTop: 2 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: tokens.mint, fontWeight: 700, marginTop: 4 }}>↑ {s.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20, marginBottom: 24 }}>
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 16 }}>{isAr ? "الوصول اليومي هذا الأسبوع" : "Daily Reach This Week"}</div>
          <BarChart data={barData} colors={barData.map((_, i) => [4, 5].includes(i) ? tokens.lavender : tokens.pastelPurple)}/>
        </div>
        <div className="card">
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 16 }}>{isAr ? "توزيع المحتوى" : "Content Performance Mix"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: isAr ? "ريلز / فيديو" : "Reels / Video", pct: 72, color: tokens.lavender },
              { label: isAr ? "كاروسيل" : "Carousel", pct: 18, color: tokens.mint },
              { label: isAr ? "صورة واحدة" : "Static Photo", pct: 10, color: tokens.golden },
            ].map((item, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: tokens.charcoal }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${item.pct}%`, background: item.color }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 6 }}>{isAr ? "تحليل الأداء اليدوي" : "Manual Performance Analysis"}</div>
        <div style={{ fontSize: 13, color: tokens.charcoalMid, marginBottom: 18 }}>{isAr ? "أدخل أرقام منشورك وسيقوم AI بتحليله" : "Enter your post metrics and AI will analyze performance"}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {["Views", "Reach", "Likes", "Shares", "Saves", "Comments"].map(field => (
            <div key={field}>
              <label className="label" style={{ fontSize: 11 }}>{field}</label>
              <input className="input-field" type="number" placeholder="0" style={{ textAlign: "center" }}/>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14 }}>
          <button className="mar-btn mar-btn-primary mar-btn-sm">
            <Icon name="analytics" size={14} color="white"/> {isAr ? "تحليل الأداء" : "Analyze Performance"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── BUSINESS PROFILE ────────────────────────────────────────────────────────
const BusinessProfile = ({ lang }: { lang: string }) => {
  const isAr = lang === "ar";
  const [saved, setSaved] = useState(false);
  const [data, setData] = useState(DB.business);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const fields = [
    { key: "name", label: isAr ? "اسم الشركة" : "Business Name", placeholder: "Maré Boutique" },
    { key: "industry", label: isAr ? "القطاع" : "Industry", placeholder: "Fashion & Lifestyle" },
    { key: "products", label: isAr ? "المنتجات / الخدمات" : "Products & Services", placeholder: "Women's fashion, accessories..." },
    { key: "targetAudience", label: isAr ? "الجمهور المستهدف" : "Target Audience", placeholder: "Women 18–35, Gulf region..." },
    { key: "brandVoice", label: isAr ? "لهجة العلامة التجارية" : "Brand Voice", placeholder: "Elegant, warm, aspirational..." },
    { key: "competitors", label: isAr ? "المنافسون" : "Competitors", placeholder: "Zara, H&M, Local boutiques..." },
    { key: "goals", label: isAr ? "الأهداف التسويقية" : "Marketing Goals", placeholder: "Increase sales 40%..." },
  ];

  return (
    <div style={{ padding: "28px 28px 40px" }} className="fade-up">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: tokens.charcoal, marginBottom: 4 }}>{isAr ? "ملف الأعمال" : "Business Profile"}</div>
          <div style={{ fontSize: 13, color: tokens.charcoalMid }}>{isAr ? "يستخدم AI هذه المعلومات في كل ردوده" : "AI uses this information across all responses"}</div>
        </div>
        <button className="mar-btn mar-btn-primary" onClick={save}>
          {saved ? <><Icon name="check" size={15} color="white"/> {isAr ? "تم الحفظ!" : "Saved!"}</> : <><Icon name="check" size={15} color="white"/> {isAr ? "حفظ التغييرات" : "Save Changes"}</>}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card" style={{ gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, rgba(124,111,205,0.2), rgba(196,184,234,0.3))`, border: "1px solid rgba(124,111,205,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="store" size={30} color={tokens.lavender}/>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: tokens.charcoal, fontFamily: "'Playfair Display', serif" }}>{data.name}</div>
              <div style={{ fontSize: 14, color: tokens.charcoalMid, marginTop: 3 }}>{data.industry}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <span className="badge badge-purple"><Icon name="instagram" size={11}/> {data.instagram}</span>
                <span className="badge badge-gold"><Icon name="tiktok" size={11}/> {data.tiktok}</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { label: isAr ? "متابعو IG" : "IG Followers", value: "42.8K" },
              { label: isAr ? "متابعو TK" : "TK Followers", value: "18.2K" },
              { label: isAr ? "نقاط النمو" : "Growth Score", value: "74/100" },
              { label: isAr ? "الخطة" : "Plan", value: "Growth" },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", padding: "14px", background: "rgba(255,255,255,0.5)", borderRadius: 14, border: "1px solid rgba(255,255,255,0.7)" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: tokens.charcoal, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: tokens.charcoalMid, marginTop: 3, fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {fields.map(f => (
          <div key={f.key} className="card" style={{ padding: "18px" }}>
            <label className="label">{f.label}</label>
            <textarea className="textarea-field" rows={2} value={(data as Record<string, string>)[f.key] || ""} onChange={e => setData({ ...data, [f.key]: e.target.value })} placeholder={f.placeholder} style={{ minHeight: 60 }}/>
          </div>
        ))}

        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, color: tokens.charcoal, marginBottom: 14 }}>{isAr ? "الحسابات الاجتماعية" : "Connected Accounts"}</div>
          {[
            { platform: "Instagram", handle: data.instagram, color: "#E1306C", icon: "instagram" },
            { platform: "TikTok", handle: data.tiktok, color: "#333", icon: "tiktok" },
          ].map(acc => (
            <div key={acc.platform} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px", borderRadius: 13, background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)", marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: acc.color + "18", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={acc.icon} size={18} color={acc.color}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: tokens.charcoal }}>{acc.platform}</div>
                <div style={{ fontSize: 12, color: tokens.charcoalMid }}>{acc.handle}</div>
              </div>
              <span className="badge badge-mint"><Icon name="check" size={10}/>Connected</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── SETTINGS ────────────────────────────────────────────────────────────────
const Settings = ({ lang, setLang }: { lang: string; setLang: (l: string) => void }) => {
  const isAr = lang === "ar";
  const [notif, setNotif] = useState({ email: true, weekly: true, tips: false });

  return (
    <div style={{ padding: "28px 28px 40px", maxWidth: 700 }} className="fade-up">
      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: tokens.charcoal, marginBottom: 24 }}>{isAr ? "الإعدادات" : "Settings"}</div>

      <div className="card" style={{ marginBottom: 20, background: "linear-gradient(135deg, rgba(124,111,205,0.12), rgba(245,200,66,0.10))", border: "1px solid rgba(124,111,205,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 13, color: tokens.charcoalMid, marginBottom: 4 }}>{isAr ? "خطتك الحالية" : "Current Plan"}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: tokens.lavender, fontFamily: "'Playfair Display', serif" }}>Growth Plan</div>
            <div style={{ fontSize: 13, color: tokens.charcoalLight, marginTop: 4 }}>100 AI generations / month · 2 social accounts</div>
          </div>
          <button className="mar-btn mar-btn-golden">{isAr ? "ترقية إلى Pro" : "Upgrade to Pro"}</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 16 }}>{isAr ? "معلومات الحساب" : "Account Info"}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label className="label">{isAr ? "الاسم الكامل" : "Full Name"}</label>
            <input className="input-field" defaultValue="Sarah Al-Hassan"/>
          </div>
          <div>
            <label className="label">{isAr ? "البريد الإلكتروني" : "Email"}</label>
            <input className="input-field" defaultValue="sarah@maretech.co" type="email"/>
          </div>
          <button className="mar-btn mar-btn-primary mar-btn-sm" style={{ alignSelf: "flex-start" }}>{isAr ? "حفظ" : "Save Changes"}</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 16 }}>{isAr ? "اللغة" : "Language & Region"}</div>
        <div className="glass-tabs" style={{ display: "flex", width: "100%" }}>
          {[
            { code: "en", label: "English", flag: "🇬🇧" },
            { code: "ar", label: "العربية", flag: "🇸🇦" },
          ].map(l => (
            <button key={l.code} className={`tab-btn ${lang === l.code ? "active" : ""}`}
              style={{ flex: 1, padding: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
              onClick={() => setLang(l.code)}>
              <span style={{ fontSize: 18 }}>{l.flag}</span> {l.label}
              {lang === l.code && <Icon name="check" size={14} color={tokens.lavender}/>}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{ fontSize: 15, fontWeight: 700, color: tokens.charcoal, marginBottom: 16 }}>{isAr ? "الإشعارات" : "Notifications"}</div>
        {[
          { key: "email", label: isAr ? "إشعارات البريد الإلكتروني" : "Email notifications" },
          { key: "weekly", label: isAr ? "التقرير الأسبوعي" : "Weekly performance report" },
          { key: "tips", label: isAr ? "نصائح التسويق من AI" : "AI marketing tips" },
        ].map(n => (
          <div key={n.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid rgba(200,195,220,0.2)" }}>
            <span style={{ fontSize: 14, color: tokens.charcoal, fontWeight: 500 }}>{n.label}</span>
            <div onClick={() => setNotif(prev => ({ ...prev, [n.key]: !(prev as Record<string, boolean>)[n.key] }))}
              style={{ width: 44, height: 24, borderRadius: 100, background: (notif as Record<string, boolean>)[n.key] ? tokens.lavender : "rgba(200,195,220,0.5)", cursor: "pointer", position: "relative", transition: "background 0.2s", boxShadow: (notif as Record<string, boolean>)[n.key] ? "0 2px 8px rgba(124,111,205,0.3)" : "none" }}>
              <div style={{ width: 18, height: 18, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: (notif as Record<string, boolean>)[n.key] ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.15)" }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const LandingPage = ({ onEnterApp, lang, setLang }: { onEnterApp: () => void; lang: string; setLang: (l: string) => void }) => {
  const isAr = lang === "ar";

  const features = [
    { icon: "bar-chart", title: isAr ? "تحليل ذكي" : "Smart Analytics", desc: isAr ? "يحلل إنستغرام وتيك توك ويكتشف أنماط النجاح لديك" : "Analyzes Instagram & TikTok to discover your winning patterns" },
    { icon: "pen", title: isAr ? "إنشاء المحتوى" : "Content Creation", desc: isAr ? "هوك، سكريبت، كابشن، هاشتاقات — في ثوانٍ" : "Hook, script, caption, hashtags — in seconds" },
    { icon: "calendar", title: isAr ? "التخطيط الأسبوعي" : "Weekly Planner", desc: isAr ? "تقويم محتوى مخصص مع أفضل أوقات النشر" : "Custom content calendar with optimal posting times" },
    { icon: "rocket", title: isAr ? "محرك الاستراتيجية" : "Strategy Engine", desc: isAr ? "خطة تسويق متكاملة بناءً على هدفك" : "Complete marketing plan based on your business goal" },
    { icon: "bot", title: isAr ? "مستشار AI" : "AI Consultant", desc: isAr ? "مستشار تسويق يعرف كل شيء عن عملك" : "Marketing consultant that knows everything about your business" },
    { icon: "trending", title: isAr ? "تحليل الأداء" : "Performance Intelligence", desc: isAr ? "يحدد ما ينجح وما يفشل ويوجهك للتحسين" : "Identifies what works, what fails, and guides improvement" },
  ];

  const plans = [
    { name: "Starter", price: "$29", desc: isAr ? "للمبتدئين" : "For beginners", features: ["50 AI generations/mo", "1 social account", "Basic analytics", "Content calendar"], popular: false },
    { name: "Growth", price: "$79", desc: isAr ? "الأكثر شيوعاً" : "Most popular", features: ["200 AI generations/mo", "3 social accounts", "Advanced analytics", "Strategy engine", "Priority support"], popular: true },
    { name: "Pro", price: "$149", desc: isAr ? "للمحترفين" : "For professionals", features: ["Unlimited generations", "10 social accounts", "White-label reports", "Team collaboration", "Dedicated AI strategist"], popular: false },
  ];

  return (
    <div className="app-bg" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.55)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.6)", padding: "0 60px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: tokens.lavender }}>Mār <span style={{ color: tokens.golden }}>AI</span></div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setLang(isAr ? "en" : "ar")} style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(200,195,220,0.4)", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", cursor: "pointer", fontSize: 13, fontWeight: 600, color: tokens.charcoalLight, fontFamily: "'DM Sans', sans-serif" }}>
            {isAr ? "EN" : "AR"}
          </button>
          <button className="mar-btn mar-btn-ghost mar-btn-sm" onClick={onEnterApp}>{isAr ? "تسجيل الدخول" : "Sign In"}</button>
          <button className="mar-btn mar-btn-primary mar-btn-sm" onClick={onEnterApp}>{isAr ? "ابدأ مجاناً" : "Start Free"}</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ padding: "90px 60px 80px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(245,200,66,0.18)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", border: "1px solid rgba(245,200,66,0.3)", borderRadius: 100, padding: "6px 16px", marginBottom: 28, fontSize: 13, fontWeight: 700, color: "#8B6914" }}>
          ⚡ {isAr ? "نظام تسويق AI متكامل" : "The Complete AI Marketing OS"}
        </div>
        <h1 style={{ fontSize: 62, fontFamily: "'Playfair Display', serif", fontWeight: 700, color: tokens.charcoal, lineHeight: 1.15, letterSpacing: "-0.03em", maxWidth: 760, margin: "0 auto 22px" }}>
          {isAr ? "مدير حملتك ومستشارك بمكان واحد" : "Your Campaign Manager & Consultant in One Place"}
        </h1>
        <p style={{ fontSize: 18, color: tokens.charcoalMid, lineHeight: 1.65, maxWidth: 520, margin: "0 auto 40px" }}>
          {isAr ? "ابدأ الان ووفر وقتك بضغطة زر" : "Start now and save your time with a single click"}
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="mar-btn mar-btn-primary" style={{ fontSize: 16, padding: "14px 32px" }} onClick={onEnterApp}>
            {isAr ? "ابدأ مجاناً" : "Start for Free"} <Icon name="arrow" size={17} color="white"/>
          </button>
          <button className="mar-btn mar-btn-ghost" style={{ fontSize: 16, padding: "14px 28px" }} onClick={onEnterApp}>
            {isAr ? "شاهد العرض التجريبي" : "View Demo Dashboard"}
          </button>
        </div>
        <div style={{ display: "flex", gap: 28, justifyContent: "center", marginTop: 44 }}>
          {[
            { v: "2,400+", l: isAr ? "صاحب عمل" : "Business Owners" },
            { v: "4.9", l: isAr ? "تقييم متوسط" : "Avg Rating" },
            { v: "10M+", l: isAr ? "قطعة محتوى" : "Content Pieces" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center", padding: "16px 28px", background: tokens.glass, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.75)", boxShadow: "0 4px 16px rgba(100,90,160,0.08)" }}>
              <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: tokens.charcoal }}>{s.v}</div>
              <div style={{ fontSize: 12, color: tokens.charcoalMid, fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: "80px 60px", background: "rgba(255,255,255,0.35)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", borderTop: "1px solid rgba(255,255,255,0.5)", borderBottom: "1px solid rgba(255,255,255,0.5)" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: tokens.lavender, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>{isAr ? "الميزات" : "Features"}</div>
          <h2 style={{ fontSize: 40, fontFamily: "'Playfair Display', serif", fontWeight: 700, color: tokens.charcoal, letterSpacing: "-0.02em" }}>{isAr ? "كل ما تحتاجه في مكان واحد" : "Everything you need in one place"}</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 1000, margin: "0 auto" }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ textAlign: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: "rgba(124,111,205,0.1)", border: "1px solid rgba(124,111,205,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Icon name={f.icon} size={24} color={tokens.lavender}/>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: tokens.charcoal, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: tokens.charcoalMid, lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ padding: "80px 60px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: tokens.lavender, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>{isAr ? "الأسعار" : "Pricing"}</div>
          <h2 style={{ fontSize: 40, fontFamily: "'Playfair Display', serif", fontWeight: 700, color: tokens.charcoal, letterSpacing: "-0.02em" }}>{isAr ? "اختر خطتك" : "Choose your plan"}</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 900, margin: "0 auto" }}>
          {plans.map((p, i) => (
            <div key={i} className="card" style={{ border: p.popular ? "1.5px solid rgba(124,111,205,0.35)" : undefined, position: "relative", textAlign: "center", boxShadow: p.popular ? "0 8px 32px rgba(124,111,205,0.2)" : undefined }}>
              {p.popular && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: `linear-gradient(135deg, ${tokens.lavender}, ${tokens.pastelPurple})`, color: "white", fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 100, boxShadow: "0 4px 12px rgba(124,111,205,0.35)" }}>{isAr ? "الأكثر شيوعاً" : "Most Popular"}</div>}
              <div style={{ fontSize: 18, fontWeight: 700, color: tokens.charcoal, marginBottom: 6 }}>{p.name}</div>
              <div style={{ fontSize: 38, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: p.popular ? tokens.lavender : tokens.charcoal, marginBottom: 4 }}>{p.price}<span style={{ fontSize: 14, color: tokens.charcoalMid }}>/mo</span></div>
              <div style={{ fontSize: 13, color: tokens.charcoalMid, marginBottom: 20 }}>{p.desc}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 22, textAlign: "left" }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: tokens.charcoal }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(109,200,162,0.15)", border: "1px solid rgba(109,200,162,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name="check" size={10} color={tokens.mint}/>
                    </div>
                    {f}
                  </div>
                ))}
              </div>
              <button className={`mar-btn ${p.popular ? "mar-btn-primary" : "mar-btn-ghost"}`} style={{ width: "100%", justifyContent: "center" }} onClick={onEnterApp}>
                {isAr ? "ابدأ الآن" : "Get Started"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "rgba(45,43,54,0.95)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", color: "white", direction: isAr ? "rtl" : "ltr", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ padding: "60px 60px 40px", display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gap: 48, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: tokens.lavenderLight, marginBottom: 16 }}>
              Mār <span style={{ color: tokens.golden }}>AI</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,0.5)", marginBottom: 24, maxWidth: 320 }}>
              {isAr ? "Mār AI هو نظام تسويق مدعوم بالذكاء الاصطناعي مصمم لأصحاب الأعمال." : "Mār AI is an AI-powered marketing operating system built for business owners."}
            </p>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "white", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>{isAr ? "من نحن" : "About"}</div>
            {[isAr ? "قصتنا" : "Our Story", isAr ? "الفريق" : "Team", isAr ? "المدونة" : "Blog"].map((l, i) => (
              <div key={i} style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", marginBottom: 12, cursor: "pointer" }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "white", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>{isAr ? "الدعم" : "Support"}</div>
            {[isAr ? "مركز المساعدة" : "Help Center", isAr ? "تواصل معنا" : "Contact Us", isAr ? "سياسة الخصوصية" : "Privacy Policy"].map((l, i) => (
              <div key={i} style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", marginBottom: 12, cursor: "pointer" }}>{l}</div>
            ))}
          </div>
        </div>
        <div style={{ padding: "20px 60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>© 2025 Mār AI. {isAr ? "جميع الحقوق محفوظة." : "All rights reserved."}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", gap: 5 }}>
            <Icon name="lock" size={12} color="rgba(255,255,255,0.2)"/>
            {isAr ? "مشفر ومحمي بالكامل" : "Fully encrypted & secure"}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<"landing" | "auth" | "app">("landing");
  const [activePage, setActivePage] = useState("dashboard");
  const [lang, setLang] = useState("en");

  const pages: Record<string, { title: string; subtitle: string; component: JSX.Element }> = {
    dashboard: { title: lang === "ar" ? "لوحة التحكم" : "Dashboard", subtitle: lang === "ar" ? "أهلاً بك Sarah" : "Welcome back, Sarah", component: <Dashboard lang={lang}/> },
    chat: { title: lang === "ar" ? "مستشار التسويق AI" : "AI Marketing Consultant", subtitle: lang === "ar" ? "مدعوم بنموذج Mār AI" : "Powered by Mār AI Model", component: <AiChat lang={lang}/> },
    planner: { title: lang === "ar" ? "مخطط المحتوى" : "Content Planner", subtitle: lang === "ar" ? "جدول أسبوعك التسويقي" : "Plan your weekly marketing", component: <ContentPlanner lang={lang}/> },
    generator: { title: lang === "ar" ? "منشئ المحتوى" : "Content Generator", subtitle: lang === "ar" ? "من فكرة إلى محتوى كامل" : "From idea to complete content", component: <ContentGenerator lang={lang}/> },
    analytics: { title: lang === "ar" ? "التحليلات" : "Analytics", subtitle: lang === "ar" ? "أداء حساباتك على المنصات" : "Your social media performance", component: <Analytics lang={lang}/> },
    business: { title: lang === "ar" ? "ملف الأعمال" : "Business Profile", subtitle: lang === "ar" ? "معلومات شركتك" : "Your business information", component: <BusinessProfile lang={lang}/> },
    settings: { title: lang === "ar" ? "الإعدادات" : "Settings", subtitle: lang === "ar" ? "تخصيص حسابك" : "Manage your account", component: <Settings lang={lang} setLang={setLang}/> },
  };

  const current = pages[activePage];

  if (screen === "landing") return (
    <>
      <style>{css}</style>
      <LandingPage onEnterApp={() => setScreen("auth")} lang={lang} setLang={setLang}/>
    </>
  );

  if (screen === "auth") return (
    <>
      <style>{css}</style>
      <AuthPage onLogin={() => setScreen("app")}/>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div className="app-bg" style={{ display: "flex", direction: lang === "ar" ? "rtl" : "ltr", minHeight: "100vh" }}>
        <Sidebar active={activePage} setActive={setActivePage} lang={lang} setLang={setLang}/>
        <div style={{ marginLeft: lang === "ar" ? 0 : 240, marginRight: lang === "ar" ? 240 : 0, flex: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <Topbar title={current.title} subtitle={current.subtitle} lang={lang}/>
          <main style={{ flex: 1, overflowY: "auto" }}>
            {current.component}
          </main>
        </div>
      </div>
    </>
  );
}
