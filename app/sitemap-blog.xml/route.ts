import { createSitemapResponse, type SitemapEntry } from "@/lib/sitemap-utils"

const blogEntries: SitemapEntry[] = [
  { path: "/blog", changefreq: "daily", priority: 0.8 },
  { path: "/blog/freelancing-vs-agency", changefreq: "monthly", priority: 0.7 },
]

export function GET() {
  return createSitemapResponse(blogEntries)
}

