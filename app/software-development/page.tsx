import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Software Development Services – Global ServiceX",
  description:
    "Global ServiceX delivers end-to-end software development loved by customers: discovery, UX, engineering, QA, DevOps, and growth enablement for high-performing products.",
  alternates: {
    canonical: "https://globalservicex.in/software-development",
  },
}

const highlights = [
  {
    title: "Strategy & Discovery",
    detail:
      "Stakeholder workshops, persona mapping, KPI alignment, and Roorkee market research ensure every software initiative ladders up to measurable business outcomes.",
  },
  {
    title: "Design & Engineering",
    detail:
      "UX/UI systems, component libraries, API-first architectures, and automated testing help Global ServiceX ship fast without compromising reliability.",
  },
  {
    title: "Launch & Optimization",
    detail:
      "DevOps pipelines, observability dashboards, feature analytics, and marketing automation keep adoption and revenue growth on track post launch.",
  },
]

const faqs = [
  {
    q: "What stacks do you work with?",
    a: "Global ServiceX builds with React, Next.js, Node.js, Python, Java, .NET, Flutter, AWS, Azure, and GCP depending on your performance, compliance, and hiring constraints.",
  },
  {
    q: "Do you support enterprise integrations?",
    a: "Yes. We integrate SAP, Salesforce, Zoho, HubSpot, core banking, and bespoke ERP systems with secure APIs, documentation, and training.",
  },
  {
    q: "How do you handle project communication?",
    a: "Clients receive shared Slack channels, weekly demos, and transparent Notion dashboards showing sprints, risks, and upcoming milestones.",
  },
]

export default function SoftwareDevelopmentPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Software Development Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Global ServiceX is the software development company customers love, blending strategy, design, engineering,
            QA, and DevOps into one accountable pod. From SaaS platforms to internal tools, we build experiences that
            balance speed, security, and maintainability.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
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
            Talk to Global ServiceX
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





