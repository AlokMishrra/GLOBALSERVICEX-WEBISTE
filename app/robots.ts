import { MetadataRoute } from "next"

const BASE_URL = "https://globalservicex.in"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/admin/", "/api/"],
    },
    sitemap: [
      `${BASE_URL}/sitemap.xml`,
      `${BASE_URL}/sitemap-pages.xml`,
      `${BASE_URL}/sitemap-services.xml`,
      `${BASE_URL}/sitemap-location.xml`,
      `${BASE_URL}/sitemap-blog.xml`,
      `${BASE_URL}/sitemap-images.xml`,
    ],
  }
}
