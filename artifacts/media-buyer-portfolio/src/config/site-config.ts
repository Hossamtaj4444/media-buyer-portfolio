/**
 * ============================================================
 * SITE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================
 * Edit this file to update your entire portfolio automatically.
 * Every page, section, and component reads from here.
 * ============================================================
 */

export const siteConfig = {
  // ─── Personal ────────────────────────────────────────────
  personal: {
    name: "Hossam Mohamed",
    initials: "HM",
    titles: [
      "Elite Media Buyer",
      "Performance Marketing Specialist",
      "Meta & Google Ads Expert",
      "Growth Marketing Consultant",
    ],
    /** Primary title shown in sidebar, About, Resume */
    primaryTitle: "Elite Media Buyer",
    shortBio:
      "Performance marketing specialist with 6+ years scaling brands to 8 figures through data-driven paid media strategies across Meta, Google, and TikTok.",
    longBio:
      "I specialize in high-budget performance media buying across Meta Ads, Google Ads, and TikTok, with a track record of managing $50M+ in total ad spend and delivering consistent 8x+ ROAS for clients across 45+ countries. From e-commerce brands to SaaS companies, I help businesses scale profitably through advanced tracking, creative testing, and data-first optimization.",
    email: "hossam@mediapro.com",
    phone: "+20 100 000 0000",
    location: "Cairo, Egypt",
    website: "#",
    profilePhoto: "/images/profile.jpg",
    profilePhotoCdn: "",         // Optional: CDN URL override
    resumeFile: "/profile/resume.pdf",
    yearsExperience: 6,
    totalAdSpend: "$50M+",
    avgROAS: "8.5x",
    totalClients: "50+",
    totalCampaigns: "150+",
  },

  // ─── Social Links ─────────────────────────────────────────
  social: {
    facebook:  "#",
    instagram: "#",
    linkedin:  "#",
    tiktok:    "#",
    youtube:   "#",
    github:    "#",
    whatsapp:  "#",
    telegram:  "#",
    discord:   "#",
    threads:   "#",
    x:         "#",   // formerly Twitter
    email:     "mailto:hossam@mediapro.com",
    website:   "#",
  },

  // ─── SEO ──────────────────────────────────────────────────
  seo: {
    title: "Hossam Mohamed | Elite Media Buyer & Performance Marketing Specialist",
    description:
      "Elite media buyer specializing in Meta Ads, Google Ads, and TikTok. $50M+ ad spend managed, 8.5x avg ROAS, 150+ campaigns. Available for high-budget projects.",
    keywords: [
      "Media Buyer", "Performance Marketing", "Meta Ads", "Facebook Ads",
      "Google Ads", "TikTok Ads", "ROAS", "Paid Media", "Growth Marketing",
      "Hossam Mohamed", "Media Buyer Portfolio", "Performance Marketer",
    ],
    ogImage: "/opengraph.jpg",
    twitterHandle: "@HossamMediaPro",
    canonicalUrl: "https://hossammohamed.com",
    language: "en",
  },

  // ─── Theme ────────────────────────────────────────────────
  theme: {
    accentColor: "#7c3aed",
    defaultLanguage: "en" as "en" | "ar" | "fr" | "de" | "es",
    supportedLanguages: ["en", "ar", "fr", "de", "es"] as const,
  },

  // ─── PWA ──────────────────────────────────────────────────
  pwa: {
    name: "Hossam Mohamed — Elite Media Buyer",
    shortName: "HM Portfolio",
    themeColor: "#0f0f1a",
    backgroundColor: "#0f0f1a",
    description: "Elite Media Buyer & Performance Marketing Specialist Portfolio",
  },

  // ─── Navigation ───────────────────────────────────────────
  nav: {
    resumeDownloadLabel: "Download CV",
    ctaLabel: "Hire Me",
    ctaHref: "#contact",
  },

  // ─── Skills (Top 10 shown on sidebar/about) ───────────────
  topSkills: [
    "Meta Ads", "Google Ads", "TikTok Ads", "Conversion Tracking",
    "ROAS Optimization", "Audience Research", "Creative Strategy",
    "GA4 / GTM", "Copywriting", "Data Analysis",
  ],

  // ─── Languages Spoken ─────────────────────────────────────
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Fluent" },
  ],

  // ─── Availability ─────────────────────────────────────────
  availability: {
    status: true,   // true = available for new projects
    label: "Available for new projects",
  },
} as const;

export type SiteConfig = typeof siteConfig;
export default siteConfig;
