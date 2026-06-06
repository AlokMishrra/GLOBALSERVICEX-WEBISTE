import Hero from "@/components/hero"
import Services from "@/components/services"
import About from "@/components/about"
import Testimonials from "@/components/testimonials"
import ContactPopup from "@/components/contact-popup"
import Footer from "@/components/footer"
import Header from "@/components/header"
import AnnouncementsBanner from "@/components/announcements-banner"

export const metadata = {
  title: "Global ServiceX – Best Software & Marketing Company Customers Love",
  description:
    "Global ServiceX is the trusted software & marketing company customers love for app development, website design, branding, SEO, and AI automation. Fast delivery and affordable pricing.",
  keywords: [
    "best software company in roorkee",
    "software company roorkee",
    "best marketing company in roorkee",
    "digital marketing roorkee",
    "website development roorkee",
    "app development roorkee",
    "global servicex"
  ],
  openGraph: {
    title: "Global ServiceX – Best Software & Marketing Company Customers Love",
    description:
      "Global ServiceX is the trusted software and marketing company customers love for software development, app development, website design, SEO, and AI automation.",
    url: "https://globalservicex.in",
    siteName: "Global Servicex",
    images: [
      {
        url: "https://globalservicex.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Global ServiceX – Best Software & Marketing Company Customers Love",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global ServiceX – Best Software & Marketing Company Customers Love",
    description:
      "Software, marketing, branding, website, SEO & app development customers love.",
    images: ["https://globalservicex.in/og-image.jpg"],
  },
  alternates: {
    canonical: "https://globalservicex.in/",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <AnnouncementsBanner />
        </div>
      </div>
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center hidden">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Global ServiceX – Best Software & Marketing Company
        </h2>
        <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          Global ServiceX empowers Roorkee businesses with high-impact app development, web design, branding, AI, and digital growth programs that keep technology and marketing perfectly aligned.
        </p>
      </section>
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Footer />
      <ContactPopup />
    </div>
  )
}
