import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Website Development Services – Global ServiceX",
  description:
    "Global ServiceX builds website development projects customers love: fast, accessible, SEO-ready, and conversion-focused experiences.",
  alternates: {
    canonical: "https://globalservicex.in/website-development",
  },
}

const features = [
  {
    title: "High-Performance Builds",
    detail:
      "Next.js, Tailwind CSS, and headless CMS stacks deliver lightning-fast websites with stellar Core Web Vitals and accessibility.",
  },
  {
    title: "Conversion-Ready UX",
    detail:
      "UX audits, heatmap insights, and CRO testing keep landing pages, forms, and product flows optimized for leads and sales.",
  },
  {
    title: "Easy Publishing",
    detail:
      "Component libraries, CMS training, and detailed documentation make it simple for your marketing team to ship updates without developers.",
  },
]

const faqs = [
  {
    q: "Do you handle migrations?",
    a: "Yes. We migrate from WordPress, Wix, Shopify, and custom stacks with redirect plans and SEO preservation.",
  },
  {
    q: "Can you integrate custom features?",
    a: "We build booking engines, calculators, multilingual content, and CRM/automation integrations tailored to your workflows.",
  },
  {
    q: "What about maintenance?",
    a: "Global ServiceX offers post-launch maintenance, analytics reviews, and roadmap planning to keep the site performing.",
  },
]

export default function WebsiteDevelopmentPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Website Development Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            From corporate sites to high-converting funnels, Global ServiceX develops websites that balance stunning
            design with measurable business goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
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
            Start a Website Project
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





