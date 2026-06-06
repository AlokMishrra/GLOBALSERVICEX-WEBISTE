import { createSitemapResponse, type SitemapEntry } from "@/lib/sitemap-utils"

const services: SitemapEntry[] = [
  { path: "/app-development", changefreq: "monthly", priority: 0.8 },
  { path: "/app-development-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/app-developer-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/custom-software-solutions", changefreq: "monthly", priority: 0.8 },
  { path: "/digital-agency-in-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/digital-marketing", changefreq: "weekly", priority: 0.8 },
  { path: "/digital-marketing-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/seo-services", changefreq: "weekly", priority: 0.8 },
  { path: "/social-media-marketing", changefreq: "monthly", priority: 0.7 },
  { path: "/software-development", changefreq: "monthly", priority: 0.8 },
  { path: "/software-company-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/best-software-company-in-roorkee", changefreq: "monthly", priority: 0.6 },
  { path: "/branding-services", changefreq: "monthly", priority: 0.7 },
  { path: "/website-development", changefreq: "monthly", priority: 0.8 },
  { path: "/website-design-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/marketing-agency-roorkee", changefreq: "monthly", priority: 0.7 },
  { path: "/best-marketing-agency-in-roorkee", changefreq: "monthly", priority: 0.6 },
  { path: "/software-company-roorkee", changefreq: "monthly", priority: 0.7 },
]

export function GET() {
  return createSitemapResponse(services)
}

