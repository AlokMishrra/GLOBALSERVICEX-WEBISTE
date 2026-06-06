import { NextResponse } from "next/server"

const BASE_URL = "https://globalservicex.in"
const DEFAULT_CACHE = "s-maxage=3600, stale-while-revalidate"

type ChangeFrequency = "daily" | "weekly" | "monthly" | "yearly"

export type ImageEntry = {
  path: string
  title?: string
  caption?: string
}

export type SitemapEntry = {
  path: string
  lastmod?: string
  changefreq?: ChangeFrequency
  priority?: number
  images?: ImageEntry[]
}

const toAbsolute = (path: string) => (path.startsWith("http") ? path : `${BASE_URL}${path}`)

export function createSitemapResponse(entries: SitemapEntry[], options?: { includeImages?: boolean }) {
  const lastmod = new Date().toISOString()
  const xmlns =
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"' +
    (options?.includeImages ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : "")

  const urlEntries = entries.map((entry) => {
    const lines = [
      "  <url>",
      `    <loc>${toAbsolute(entry.path)}</loc>`,
      `    <lastmod>${entry.lastmod ?? lastmod}</lastmod>`,
    ]

    if (entry.changefreq) lines.push(`    <changefreq>${entry.changefreq}</changefreq>`)
    if (typeof entry.priority === "number") lines.push(`    <priority>${entry.priority}</priority>`)

    if (options?.includeImages && entry.images?.length) {
      entry.images.forEach((image) => {
        const imageLoc = encodeURI(toAbsolute(image.path))
        lines.push("    <image:image>")
        lines.push(`      <image:loc>${imageLoc}</image:loc>`)
        if (image.title) lines.push(`      <image:title><![CDATA[${image.title}]]></image:title>`)
        if (image.caption) lines.push(`      <image:caption><![CDATA[${image.caption}]]></image:caption>`)
        lines.push("    </image:image>")
      })
    }

    lines.push("  </url>")
    return lines.join("\n")
  })

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset ${xmlns}>`,
    ...urlEntries,
    "</urlset>",
  ].join("\n")

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": DEFAULT_CACHE,
    },
  })
}

