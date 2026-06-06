import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Digital Marketing Company in Roorkee – Global ServiceX",
  description:
    "Drive predictable growth with Global ServiceX digital marketing services covering SEO, PPC, social media, content, automation, and analytics.",
  alternates: {
    canonical: "https://globalservicex.in/digital-marketing-roorkee",
  },
}

const pillars = [
  {
    title: "SEO & Content",
    detail:
      "Technical fixes, schema, pillar-cluster content, and backlink outreach tailored to Roorkee + Uttarakhand intent.",
  },
  {
    title: "Paid Media",
    detail:
      "Full-funnel Google, Meta, and LinkedIn campaigns with live dashboards, weekly optimization, and CRO testing.",
  },
  {
    title: "Social & Community",
    detail:
      "Daily content calendars, influencer collaborations, ORM workflows, and WhatsApp engagement plans.",
  },
  {
    title: "Automation & Analytics",
    detail:
      "HubSpot, Zoho, and Make.com automation syncing leads, email nurtures, and sales alerts into actionable dashboards.",
  },
]

const faqs = [
  {
    q: "How do you report performance?",
    a: "Clients receive weekly scorecards plus monthly deep dives with channel insights, learnings, and next experiments.",
  },
  {
    q: "Can you work with existing creative agencies?",
    a: "Yes. We collaborate with in-house or partner studios while managing strategy, media buying, and analytics.",
  },
  {
    q: "Do you run local campaigns?",
    a: "We create Roorkee-specific geotargeted ads, local landing pages, and event marketing kits to capture nearby demand.",
  },
  {
    q: "What budgets do you support?",
    a: "Engagements range from INR 30K/month for focused SEO retainers to multi-lakh omnichannel campaigns with dedicated squads.",
  },
]

export default function DigitalMarketingRoorkeePage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Digital Marketing Company in Roorkee</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            When Roorkee businesses want measurable pipelines, they lean on Global ServiceX. Our growth marketers build
            channel strategies, content systems, paid media plans, and automation workflows that keep your teams focused
            on qualified conversations. We coordinate closely with the <Link href="/software-company-roorkee" className="text-yellow-600 font-semibold">software</Link> and <Link href="/website-design-roorkee" className="text-yellow-600 font-semibold">website</Link> squads so landing pages, lead magnets, and analytics
            tracking are ready before campaigns go live.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Sales Enablement & Training</h2>
          <p>
            Marketing success depends on fast follow-up. We create playbooks, scripts, and personalized video outreach
            templates so your sales and customer success teams convert leads quickly. Workshops ensure everyone knows how
            to interpret dashboards, nurture sequences, and attribution models.
          </p>
          <p>
            Internal teams can also shadow our strategists to learn campaign planning, analytics QA, and creative
            briefing best practices, helping you bring more capabilities in-house over time.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-2">
              <h2 className="text-2xl font-semibold text-gray-900">{pillar.title}</h2>
              <p className="text-gray-700 text-base leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Growth Process</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Audit analytics, CRM, content, and creative assets to find quick wins.</li>
            <li>Map campaigns with budgets, KPIs, and experiment backlogs.</li>
            <li>Launch creatives, landing pages, and automation with weekly optimization sprints.</li>
            <li>Enable sales with scripts, case studies, and personalized follow-ups.</li>
          </ol>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Content & Backlink Calendar</h2>
          <p>
            We help you publish on Medium, LinkedIn, Quora, and Roorkee directories such as JustDial and IndiaMart. This
            boosts domain authority while pushing relevant traffic back to your <Link href="/marketing-agency-roorkee" className="text-yellow-600 font-semibold">marketing</Link> and <Link href="/software-company-roorkee" className="text-yellow-600 font-semibold">software</Link> hubs.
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

