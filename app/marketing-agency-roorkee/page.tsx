import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Best Marketing Agency in Roorkee – Digital Growth with Global ServiceX",
  description:
    "Scale your Roorkee business with Global ServiceX marketing agency services covering SEO, social media, paid ads, branding, and automation.",
  alternates: {
    canonical: "https://globalservicex.in/marketing-agency-roorkee",
  },
}

const services = [
  {
    title: "Search Engine Optimization",
    detail:
      "Thorough audits, keyword clustering, schema implementation, internal linking, and content calendars built specifically for Roorkee intent.",
  },
  {
    title: "Social Media & Creative",
    detail:
      "Reels, carousels, influencer collaborations, and LinkedIn thought-leadership supported by reusable design systems and brand guidelines.",
  },
  {
    title: "Paid Media & Lead Funnels",
    detail:
      "Performance campaigns across Google, Meta, and LinkedIn paired with landing pages, conversion tracking, and nurture emails.",
  },
  {
    title: "Automation & Analytics",
    detail:
      "Marketing automation via HubSpot, Zoho, Mailchimp, and custom dashboards so sales teams can respond to hot leads instantly.",
  },
]

const faqs = [
  {
    q: "Do you integrate marketing with software builds?",
    a: "Yes. Our software team shares sprint plans with marketing so websites, apps, and campaigns launch together with consistent messaging.",
  },
  {
    q: "What KPIs do you track?",
    a: "Organic sessions, keyword rankings, CAC, ROAS, MQLs, SQLs, revenue, and retention. Clients receive weekly Looker reports plus quarterly deep dives.",
  },
  {
    q: "Can you support bilingual campaigns?",
    a: "We create English and Hindi content for ads, websites, and WhatsApp flows, ensuring Roorkee audiences feel at home.",
  },
  {
    q: "Do you handle offline marketing?",
    a: "Yes—event branding, print collateral, and on-ground activation kits are produced alongside digital campaigns for cohesive storytelling.",
  },
]

export default function MarketingAgencyRoorkeePage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Best Marketing Agency in Roorkee</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Global ServiceX plans, designs, and executes marketing programs that help Roorkee brands dominate organic and
            paid channels. We combine SEO, content, social media, advertising, automation, and conversion rate
            optimization in the same roadmap, so your team sees one set of KPIs and action items. Whether you run a local
            service business, a fast-growing SaaS, or a direct-to-consumer storefront, our agency brings proven playbooks
            adapted from successful campaigns on the <Link href="/digital-marketing-roorkee" className="text-yellow-600 font-semibold">digital marketing</Link> and <Link href="/software-company-roorkee" className="text-yellow-600 font-semibold">software</Link> sides of the house.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Integrated with Product & Sales</h2>
          <p>
            Marketing never happens in isolation. We work alongside your product, sales, and customer success teams so
            that campaign insights shape feature roadmaps and onboarding flows. When the <Link href="/software-company-roorkee" className="text-yellow-600 font-semibold">software squad</Link> ships a new module,
            our marketers update launch emails, knowledge base posts, and sales decks the same day.
          </p>
          <p>
            Revenue teams appreciate our enablement kits—battle cards, objection handling scripts, ROI calculators, and
            customized proposal templates—that keep messaging sharp from the first ad touch to contract signature.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-2">
              <h2 className="text-2xl font-semibold text-gray-900">{service.title}</h2>
              <p className="text-gray-700 text-base leading-relaxed">{service.detail}</p>
            </div>
          ))}
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Roorkee-Focused Campaign Playbook</h2>
          <p>
            Local keyword research, hyperlocal landing pages, JustDial/Sulekha directory optimizations, and backlink
            outreach to Uttarakhand publishers form the baseline of every campaign. We then layer video storytelling,
            influencer partnerships with Roorkee creators, and geotargeted ads for events or store launches. Offline
            kits—banners, standees, flyers—mirror the creative you see on Instagram, ensuring consistent recall.
          </p>
          <p>
            Clients also gain access to our marketing automation stack, where leads from <Link href="/website-design-roorkee" className="text-yellow-600 font-semibold">website forms</Link>, WhatsApp broadcasts, and
            paid ads flow into CRM dashboards with priority scores.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Content & Creative Studio</h2>
          <p>
            Need a new identity to match your growth ambitions? Our branding specialists craft logo suites, typography
            stacks, and campaign templates that translate from reels to billboards. Content strategists map editorial
            calendars for the <Link href="/blog" className="text-yellow-600 font-semibold">blog</Link>, LinkedIn articles, Medium stories, and Quora answers to support backlink acquisition and thought
            leadership for founders.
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
            Plan a Growth Sprint
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}

