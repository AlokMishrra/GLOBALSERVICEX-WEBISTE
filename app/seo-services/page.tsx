import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "SEO Services – Global ServiceX",
  description:
    "Global ServiceX delivers SEO services customers love: technical fixes, on-page optimization, authority building, and localized Roorkee strategies.",
  alternates: {
    canonical: "https://globalservicex.in/seo-services",
  },
}

const services = [
  {
    title: "Technical SEO",
    detail:
      "Site audits, Core Web Vitals tuning, schema markup, and crawl management keep your website fast and search-friendly.",
  },
  {
    title: "On-Page & Content",
    detail:
      "Keyword research, entity-driven briefs, and optimized landing pages help Global ServiceX capture transactional and informational intent.",
  },
  {
    title: "Authority & Local SEO",
    detail:
      "Backlink campaigns, Google Business Profile optimization, and Roorkee citation management boost domain authority and map visibility.",
  },
]

const faqs = [
  {
    q: "How long until we see results?",
    a: "Most clients notice ranking and traffic improvements within 8–12 weeks, with compounding gains as content and links scale.",
  },
  {
    q: "Do you provide reports?",
    a: "Yes. Monthly SEO scorecards show keyword movement, traffic, conversions, and next-step recommendations.",
  },
  {
    q: "Can you work with our developers?",
    a: "We provide prioritized technical tickets, collaborate in your repos, and guide internal teams through implementation.",
  },
]

export default function SeoServicesPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">SEO Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Our SEO specialists combine technical rigor with compelling storytelling so your brand outranks competitors
            and attracts qualified traffic from Roorkee and beyond.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((item) => (
            <div key={item.title} className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">{item.title}</h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="border border-gray-200 rounded-2xl p-4 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900">{faq.q}</h3>
                <p className="text-gray-700 mt-2 text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="inline-flex items-center px-6 py-3 rounded-xl bg-yellow-500 text-black font-semibold shadow-lg">
            Boost SEO with Global ServiceX
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





