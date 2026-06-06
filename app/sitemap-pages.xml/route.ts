import { createSitemapResponse, type SitemapEntry } from "@/lib/sitemap-utils"

const pages: SitemapEntry[] = [
  { path: "/", changefreq: "daily", priority: 1 },
  { path: "/admin", changefreq: "weekly", priority: 0.7 },
  { path: "/admin/certificate-generator", changefreq: "weekly", priority: 0.6 },
  { path: "/certificate-generator", changefreq: "weekly", priority: 0.8 },
  { path: "/my-applications", changefreq: "monthly", priority: 0.6 },
  { path: "/careers", changefreq: "weekly", priority: 0.8 },
  { path: "/careers/team", changefreq: "monthly", priority: 0.7 },
  { path: "/careers/internship", changefreq: "weekly", priority: 0.7 },
  { path: "/alok-mishra-founder", changefreq: "monthly", priority: 0.7 },
  { path: "/global-services-in-india", changefreq: "monthly", priority: 0.7 },
  { path: "/services", changefreq: "weekly", priority: 0.9 },
  { path: "/services/roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/services/uttarakhand", changefreq: "monthly", priority: 0.7 },
  { path: "/services-in-roorkee", changefreq: "monthly", priority: 0.6 },
  { path: "/privacy-policy", changefreq: "yearly", priority: 0.5 },
  { path: "/terms-and-conditions", changefreq: "yearly", priority: 0.5 },
  { path: "/refund-policy", changefreq: "yearly", priority: 0.5 },
  { path: "/disclaimer", changefreq: "yearly", priority: 0.5 },
]

export function GET() {
  return createSitemapResponse(pages)
}

