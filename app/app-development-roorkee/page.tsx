import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "App Development Company in Roorkee – Global ServiceX",
  description:
    "Build high-performing Android, iOS, and cross-platform apps with Global ServiceX. Strategy, UX, development, QA, and growth support from Roorkee experts.",
  alternates: {
    canonical: "https://globalservicex.in/app-development-roorkee",
  },
}

const capabilities = [
  "Native Android (Kotlin) and iOS (Swift) builds plus React Native and Flutter cross-platform apps.",
  "Offline-first architecture, push notifications, deep links, analytics, and crash monitoring baked in.",
  "Secure API design, payment gateways, OTP flows, multilingual interfaces, and role-based access.",
  "App Store Optimization, release management, beta testing, and user onboarding campaigns.",
  "Post-launch optimization: funnel analysis, feature prioritization, and marketing automation.",
]

const industries = [
  "Marketplace & eCommerce apps",
  "Healthcare appointment and telemedicine apps",
  "Field service, logistics, and workforce apps",
  "Education, coaching, and community apps",
  "Finance, lending, and cooperative society apps",
  "Hospitality, travel, and local tourism apps",
]

const faqs = [
  {
    q: "How quickly can you launch an MVP?",
    a: "Discovery takes one week, design + prototype another two, and initial builds typically ship to beta testers within 8-10 weeks depending on feature scope.",
  },
  {
    q: "Do you handle backend and integrations?",
    a: "Yes. Our full-stack team builds APIs, admin portals, and analytics dashboards while integrating CRMs, ERPs, or third-party SaaS platforms.",
  },
  {
    q: "Can you embed product analysts or PMs with us?",
    a: "We can dedicate a product owner who sits in your standups, manages the backlog, and coordinates releases across engineering and marketing.",
  },
  {
    q: "What about maintenance and upgrades?",
    a: "Choose from fixed retainers or pay-as-you-go. Every engagement includes monitoring, crash reporting, documentation, and security updates.",
  },
]

export default function AppDevelopmentRoorkeePage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">App Development Company in Roorkee</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Global ServiceX blends product thinking, UX research, native engineering, QA automation, and go-to-market
            planning to deliver apps that win users from the first tap. We prototype rapidly, validate journeys with real
            users, and align releases with your marketing calendars so acquisition, activation, and retention happen in
            concert. By combining our <Link href="/software-company-roorkee" className="text-yellow-600 font-semibold">software expertise</Link> with <Link href="/marketing-agency-roorkee" className="text-yellow-600 font-semibold">growth services</Link>, Roorkee founders get a single accountable partner for
            product-market fit and scale.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Training & Support</h2>
          <p>
            We deliver admin manuals, API references, and recorded training for your support agents, franchise partners,
            or campus ambassadors. When updates roll out, release notes and changelog emails keep stakeholders informed.
          </p>
          <p>
            Founders can co-create feature roadmaps with our product strategists, ensuring investor goals and customer
            feedback influence every sprint. Emergency support and monitoring packages are also available.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Capabilities</h2>
          <ul className="list-disc pl-5 space-y-2 text-base sm:text-lg leading-relaxed">
            {capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900">Industries & Use Cases</h2>
            <div className="grid gap-2">
              {industries.map((industry) => (
                <div key={industry}>{industry}</div>
              ))}
            </div>
          </div>
          <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900">Product + Growth Alignment</h2>
            <p>
              Launch support includes in-app analytics, Firebase performance monitoring, <Link href="/digital-marketing-roorkee" className="text-yellow-600 font-semibold">ASO research</Link>, onboarding emails, and paid
              campaigns so user acquisition and retention are measurable from the start.
            </p>
          </div>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Security & Quality</h2>
          <p>
            Code reviews, GitHub Actions pipelines, device-farm testing, and OWASP checklists keep your app reliable.
            We also document data flows for compliance-heavy sectors like BFSI and healthcare operating within Roorkee.
          </p>
        </div>

        <div className="space-y-4">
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
            Start Your App Project
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}

