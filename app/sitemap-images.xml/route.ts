import { createSitemapResponse, type SitemapEntry } from "@/lib/sitemap-utils"

const imageEntries: SitemapEntry[] = [
  {
    path: "/",
    priority: 0.9,
    changefreq: "weekly",
    images: [
      { path: "/images/team.png", title: "Global ServiceX team", caption: "Product and marketing team collaborating in Roorkee." },
      { path: "/images/branding.png", title: "Branding showcase", caption: "Brand identity work for regional businesses." },
      { path: "/images/marketing.png", title: "Marketing dashboard", caption: "Campaign insights and growth dashboard." },
      { path: "/images/logo.png", title: "Global ServiceX primary logo" },
      { path: "/images/logo - Copy.png", title: "Global ServiceX alt mark" },
      { path: "/gs-logo.png", title: "Global ServiceX monogram" },
    ],
  },
  {
    path: "/careers",
    changefreq: "monthly",
    images: [
      { path: "/placeholder-user.jpg", title: "Global ServiceX team member" },
      { path: "/placeholder-logo.png", title: "Global ServiceX partnership logo" },
    ],
  },
  {
    path: "/services",
    changefreq: "monthly",
    images: [
      { path: "/placeholder.jpg", title: "Service showcase", caption: "UI showcasing app, web, and branding deliverables." },
      { path: "/placeholder.svg", title: "Service icon set" },
    ],
  },
]

export function GET() {
  return createSitemapResponse(imageEntries, { includeImages: true })
}

