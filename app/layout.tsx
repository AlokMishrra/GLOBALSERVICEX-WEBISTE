import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import dynamic from "next/dynamic"
import CareerPopup from "@/components/career-popup"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"

const inter = Inter({ subsets: ["latin"] })

const Chatbot = dynamic(() => import("@/components/chatbot"), { ssr: false })

const BUSINESS_INFO = {
  name: "Global ServiceX",
  alternateName: "Global Servicex",
  url: "https://globalservicex.in",
  logo: "https://globalservicex.in/og-image.jpg",
  image: "https://globalservicex.in/og-image.jpg",
  phone: "+91 7248316506",
  address: {
    streetAddress: "Dehradun Road",
    addressLocality: "Roorkee",
    addressRegion: "Uttarakhand",
    postalCode: "247667",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/globalservices369",
    "https://www.linkedin.com/in/alokmishra-globalservices",
    "https://www.facebook.com/globalservicex",
    "https://twitter.com/globalservicex",
  ],
}

const schemaOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BUSINESS_INFO.name,
  alternateName: BUSINESS_INFO.alternateName,
  url: BUSINESS_INFO.url,
  logo: BUSINESS_INFO.logo,
  image: BUSINESS_INFO.image,
  description:
    "Global ServiceX is Roorkee's trusted partner for software development, app development, branding, automation, and digital marketing.",
  telephone: BUSINESS_INFO.phone,
  address: {
    "@type": "PostalAddress",
    ...BUSINESS_INFO.address,
  },
  sameAs: BUSINESS_INFO.sameAs,
  foundingDate: "2020",
  founder: {
    "@type": "Person",
    name: "Alok Mishra",
    jobTitle: "Founder & CEO",
    url: "https://globalservicex.in/alok-mishra-founder",
  },
}

const schemaLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS_INFO.name,
  url: BUSINESS_INFO.url,
  telephone: BUSINESS_INFO.phone,
  logo: BUSINESS_INFO.logo,
  address: {
    "@type": "PostalAddress",
    ...BUSINESS_INFO.address,
  },
  areaServed: {
    "@type": "City",
    name: "Roorkee",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: BUSINESS_INFO.sameAs,
}

const schemaWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Global ServiceX",
  url: BUSINESS_INFO.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${BUSINESS_INFO.url}/?s={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
}

const schemaService = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Software Development, App Development, Website Design, Digital Marketing, Branding",
  provider: {
    "@type": "Organization",
    name: BUSINESS_INFO.name,
    url: BUSINESS_INFO.url,
    telephone: BUSINESS_INFO.phone,
    address: {
      "@type": "PostalAddress",
      ...BUSINESS_INFO.address,
    },
  },
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 29.8668,
      longitude: 77.8781,
    },
    geoRadius: 100000,
  },
}

const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Global ServiceX provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Global ServiceX combines software development, mobile app development, website design, branding, SEO, paid marketing, and AI automation so Roorkee businesses get end-to-end digital growth support.",
      },
    },
    {
      "@type": "Question",
      name: "How fast can projects start?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Discovery workshops begin within five business days, after which we align on KPIs, assign the squad, and start sprint planning for delivery.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer post-launch support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, every engagement includes structured hypercare, performance monitoring, documentation, and optional retainers for new features or marketing experiments.",
      },
    },
    {
      "@type": "Question",
      name: "Can you collaborate with our internal team?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We embed with founders, marketing teams, and IT departments using shared roadmaps, repositories, and analytics dashboards to keep everyone aligned.",
      },
    },
  ],
}

const schemaBlocks = [schemaOrganization, schemaLocalBusiness, schemaWebsite, schemaService, schemaFAQ]

export const metadata: Metadata = {
  title: "Global ServiceX – Best Software & Marketing Company Customers Love",
  description:
    "Global ServiceX is the trusted software & marketing company customers love for app development, website design, branding, SEO and AI automation services. Fast delivery and affordable pricing.",
  keywords: [
    "Global Servicex",
    "Global Services",
    "software company Roorkee",
    "software company Uttarakhand",
    "best software company India",
    "app development Roorkee",
    "web development Uttarakhand",
    "software development company",
    "mobile app development",
    "website development",
    "AI solutions",
    "automation services",
    "digital marketing",
    "freelance platform",
    "tech company Roorkee",
    "IT services Uttarakhand",
    "software solutions",
    "custom software development",
    "e-commerce development",
    "business automation",
    "cloud solutions",
    "data analytics",
    "machine learning",
    "artificial intelligence",
    "blockchain development",
    "cybersecurity services",
    "Alok Mishra",
    "globalservicex.in",
    "top software company",
    "best tech company",
    "leading software firm",
    "premium software services",
    "innovative technology solutions",
    "reliable software partner",
    "professional development team",
    "award winning software company",
    "trusted technology partner",
    "expert software developers",
    "quality software solutions",
    "affordable software services",
    "fastest growing tech company",
    "cutting edge technology",
    "modern software development",
    "scalable software solutions",
    "enterprise software development",
    "startup software solutions",
    "SME software services",
    "corporate software development"
  ],
  authors: [{ name: "Alok Mishra", url: "https://globalservicex.in" }],
  creator: "Alok Mishra - Global Servicex",
  publisher: "Global Servicex",
  robots: { 
    index: true, 
    follow: true, 
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 }
  },
  generator: "Next.js",
  applicationName: "Global Servicex",
  referrer: "origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://globalservicex.in",
    siteName: "Global Servicex",
    title: "Global ServiceX – Best Software & Marketing Company Customers Love",
    description:
      "Global ServiceX is the software and marketing company customers love for software development, app development, website design, SEO, and AI automation.",
    images: [
      {
        url: "https://globalservicex.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Global ServiceX – Best Software & Marketing Company Customers Love",
        type: "image/jpeg"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@globalservicex",
    creator: "@alokmishra_gs",
    title: "Global ServiceX – Best Software & Marketing Company Customers Love",
    description:
      "Software, marketing, branding, website, SEO & app development customers love.",
    images: ["https://globalservicex.in/og-image.jpg"]
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "any", type: "image/png" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#fbbf24" }
    ]
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://globalservicex.in/",
    languages: {
      'en-IN': 'https://globalservicex.in/',
      'en-US': 'https://globalservicex.in/'
    }
  },
  category: "Technology",
  classification: "Software Development Company",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" sizes="any" type="image/png" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#fbbf24" />
        <meta name="title" content="Global ServiceX – Best Software & Marketing Company Customers Love" />
        <meta
          name="description"
          content="Global ServiceX is Roorkee’s leading software & marketing company offering app development, website design, branding, SEO and AI automation services. Fast delivery and affordable pricing."
        />
        <meta
          name="keywords"
          content="best software company in roorkee, software company roorkee, best marketing company in roorkee, digital marketing roorkee, website development roorkee, app development roorkee, global servicex"
        />
        <link rel="canonical" href="https://globalservicex.in/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://globalservicex.in/" />
        <meta property="og:title" content="Global ServiceX – Best Software & Marketing Company Customers Love" />
        <meta
          property="og:description"
          content="Roorkee’s best software and marketing company offering software development, app development, website design, SEO, and AI automation."
        />
        <meta property="og:image" content="https://globalservicex.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Global ServiceX – Best Software & Marketing Company Customers Love" />
        <meta property="twitter:description" content="Software, marketing, branding, website, SEO & app development in Roorkee." />
        <meta property="twitter:image" content="https://globalservicex.in/og-image.jpg" />
        <Script src="/script.js" strategy="afterInteractive" defer />
        {schemaBlocks.map((schema, index) => (
          <Script
            key={`schema-${index}`}
            id={`schema-${index}`}
            type="application/ld+json"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className={inter.className}>
        {children}
        <Toaster />
        <Chatbot />
        <CareerPopup />
        <Analytics />
      </body>
    </html>
  )
}
