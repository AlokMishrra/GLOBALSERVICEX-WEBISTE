import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Digital Marketing Services – Global ServiceX",
  description:
    "Global ServiceX runs full-funnel digital marketing loved by customers: SEO, performance ads, content, automation, and analytics for predictable growth.",
  alternates: {
    canonical: "https://globalservicex.in/digital-marketing",
  },
}

const pillars = [
  {
    title: "SEO & Content",
    detail:
      "Technical fixes, schema, topic clusters, and Roorkee-focused landing pages that build compounding organic traffic.",
  },
  {
    title: "Paid Media & CRO",
    detail:
      "Performance creatives, audience experiments, and conversion rate optimization so every rupee spent ties back to pipeline.",
  },
  {
    title: "Automation & Analytics",
    detail:
      "HubSpot, Zoho, and custom automations keep leads nurtured while dashboards make ROI obvious to founders and CMOs.",
  },
]

const faqs = [
  {
    q: "Can you manage multiple channels simultaneously?",
    a: "Yes. Global ServiceX manages SEO, paid search, social, email, and WhatsApp automation in the same sprint cadence.",
  },
  {
    q: "How transparent is reporting?",
    a: "Clients receive weekly scorecards, Looker dashboards, and quarterly strategy reviews covering wins, losses, and next experiments.",
  },
  {
    q: "Do you handle content production?",
    a: "Our creative studio writes copy, designs assets, and produces short-form video so messaging stays consistent across channels.",
  },
]

export default function DigitalMarketingPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Digital Marketing Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Global ServiceX connects strategy, creative, paid media, and automation so brands earn loyal customers across
            India. Our growth squads behave like an in-house team and obsess over measurable ROI.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((item) => (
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
            Launch Campaigns
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





