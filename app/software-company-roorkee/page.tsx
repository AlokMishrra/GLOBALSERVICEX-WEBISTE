import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Best Software Company in Roorkee – Global ServiceX",
  description:
    "Partner with Global ServiceX, Roorkee’s best software company for custom apps, automation, cloud platforms, and secure enterprise integrations.",
  alternates: {
    canonical: "https://globalservicex.in/software-company-roorkee",
  },
}

const industries = [
  "Manufacturing & industrial automation",
  "Education & e-learning platforms",
  "Retail, D2C & marketplaces",
  "Healthcare, diagnostics & wellness",
  "Hospitality, travel & local tourism",
  "Finance, NBFC & cooperative societies",
]

const process = [
  {
    title: "Discovery & Architecture",
    detail:
      "We audit your current stack, map business rules, and co-create a modular architecture that supports rapid releases and future integrations.",
  },
  {
    title: "Design & Prototyping",
    detail:
      "Clickable prototypes and user stories allow stakeholders to test journeys before development. Accessibility, localization, and offline use cases are built in.",
  },
  {
    title: "Build, Test & Deploy",
    detail:
      "Full-stack engineers ship in two-week sprints with automated testing, observability, and performance budgets that keep experiences fast across Roorkee and national users.",
  },
  {
    title: "Grow & Optimize",
    detail:
      "Post-launch, we align with the marketing and operations teams to add features, automate reports, and keep documentation updated for internal adoption.",
  },
]

const faqs = [
  {
    q: "Do you modernize legacy systems for Roorkee companies?",
    a: "Yes. We refactor monolithic apps, migrate databases, and wrap legacy ERPs with secure APIs. Engagements include rollback plans and knowledge transfer so your in-house IT team stays confident.",
  },
  {
    q: "Can Global ServiceX collaborate with our marketing or sales team?",
    a: "Absolutely. We integrate software sprints with SEO, paid campaigns, and CRM automation handled by our marketing agency squad, ensuring a single roadmap for growth.",
  },
  {
    q: "How do you keep projects on time?",
    a: "Every build has sprint backlogs, demo days, and shared dashboards. Stakeholders can review priorities via Notion docs and Statuspage updates without hunting through email.",
  },
  {
    q: "What engagement models are available?",
    a: "Pick from fixed-scope builds, dedicated squads, or staff augmentation. Each model includes transparent milestones, pricing, and access to our Roorkee-based delivery center.",
  },
]

export default function SoftwareCompanyRoorkeePage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Best Software Company in Roorkee</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Global ServiceX architects reliable, secure, and scalable software for Roorkee organizations that need more
            than basic templates. From industrial automation dashboards to multi-tenant SaaS products, we keep discovery,
            UX, engineering, and DevOps under one roof. Leverage our <Link href="/app-development-roorkee" className="text-yellow-600 font-semibold">app studio</Link> and <Link href="/digital-marketing-roorkee" className="text-yellow-600 font-semibold">growth lab</Link> to ensure your launch strategy, customer onboarding,
            and analytics tracking are ready on day one. Our office near Dehradun Road keeps us close to local founders,
            while remote-ready processes let us collaborate with global stakeholders.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Local Partnerships & Support</h2>
          <p>
            Because we are headquartered in Roorkee, on-site workshops, plant visits, and leadership reviews are easy to
            schedule. We routinely collaborate with IIT Roorkee alumni, co-working spaces, and industrial associations to
            host product demos and thought-leadership sessions. This keeps your brand visible while we co-create the
            roadmap.
          </p>
          <p>
            Support plans range from weekday coverage to 24/7 monitoring for mission-critical deployments. You can track
            tickets inside the <Link href="/my-applications" className="text-yellow-600 font-semibold">client portal</Link> and escalate directly to your success manager for rapid resolutions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900">What We Build</h2>
            <p>
              Custom ERPs, inventory platforms, IoT monitoring portals, financial dashboards, customer-facing portals,
              and API ecosystems that sync seamlessly with SAP, Zoho, HubSpot, and bespoke CRMs. We also design NoCode
              admin consoles so your staff can manage content, approvals, and automations without technical support.
            </p>
          </div>
          <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900">Why Roorkee Chooses Us</h2>
            <p>
              4+ years of delivery experience, 50+ successful launches, sprint-based governance, and proactive support
              make us the preferred partner for startups and enterprises alike. We align with your procurement process,
              provide detailed documentation, and maintain SLAs for mission-critical deployments.
            </p>
          </div>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Industries We Serve</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((industry) => (
              <div key={industry} className="text-gray-700">
                {industry}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Our Proven Process</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {process.map((step) => (
              <div key={step.title} className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Recent Wins</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Built a multi-location maintenance platform that syncs technician routes, QR-based checklists, and client portals.</li>
            <li>Rolled out a learning management system for a Roorkee coaching network complete with payment integrations and alumni analytics.</li>
            <li>Launched a retail commerce stack combining POS integrations, inventory forecasting, and loyalty apps.</li>
          </ul>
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
            Book a Consultation
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}

