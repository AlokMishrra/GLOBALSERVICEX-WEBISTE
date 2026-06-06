import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Custom Software Solutions – Global ServiceX",
  description:
    "Global ServiceX designs custom software solutions customers love: automation, dashboards, portals, and integrations built around your workflows and growth goals.",
  alternates: {
    canonical: "https://globalservicex.in/custom-software-solutions",
  },
}

const solutions = [
  {
    title: "Workflow Automation",
    detail:
      "Build approval systems, task orchestration, and smart notifications that connect CRMs, ERPs, WhatsApp, and data warehouses.",
  },
  {
    title: "Data & Analytics",
    detail:
      "Custom dashboards, IoT monitoring, and predictive forecasting tools give leadership always-on visibility across Roorkee operations.",
  },
  {
    title: "Customer Portals",
    detail:
      "Role-based portals, self-service knowledge bases, and branded apps create premium experiences for clients, partners, and franchisees.",
  },
]

const faqs = [
  {
    q: "Can you modernize legacy workflows?",
    a: "Yes. We refactor monoliths, wrap legacy software with APIs, and design modular layers so your team can evolve without downtime.",
  },
  {
    q: "How do you ensure scalability?",
    a: "We architect with microservices, event-driven systems, and cloud-native infrastructure. Load testing and observability keep performance stable as users grow.",
  },
  {
    q: "Do you provide documentation?",
    a: "Every release includes architecture diagrams, API specs, runbooks, and recorded training so your staff can maintain the platform confidently.",
  },
]

export default function CustomSoftwareSolutionsPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Custom Software Solutions</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Global ServiceX crafts custom software solutions tailored to your processes, compliance requirements, and
            customer expectations. We co-create every module with stakeholders so adoption and ROI stay high.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {solutions.map((item) => (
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
            Build with Global ServiceX
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





