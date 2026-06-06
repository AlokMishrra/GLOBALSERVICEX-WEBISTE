import { createSitemapResponse, type SitemapEntry } from "@/lib/sitemap-utils"

const locationPaths = [
  "/andhra-pradesh",
  "/assam",
  "/bihar",
  "/chhattisgarh",
  "/delhi",
  "/gujarat",
  "/haryana",
  "/himachal-pradesh",
  "/jharkhand",
  "/karnataka",
  "/kerala",
  "/madhya-pradesh",
  "/maharashtra",
  "/odisha",
  "/punjab",
  "/rajasthan",
  "/tamil-nadu",
  "/telangana",
  "/uttar-pradesh",
  "/uttarakhand",
  "/west-bengal",
  "/roorkee",
]

const locations: SitemapEntry[] = locationPaths.map((path) => ({
  path,
  changefreq: "monthly",
  priority: 0.7,
}))

export function GET() {
  return createSitemapResponse(locations)
}

