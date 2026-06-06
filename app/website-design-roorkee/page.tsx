import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Website Design Company in Roorkee – Global ServiceX",
  description:
    "Get conversion-ready, SEO-friendly websites designed and built in Roorkee by Global ServiceX with branding, copywriting, and performance optimization.",
  alternates: {
    canonical: "https://globalservicex.in/website-design-roorkee",
  },
}

const deliverables = [
  "Research-backed UX wireframes, persona journeys, and content hierarchies.",
  "WCAG-compliant, responsive UI kits powered by Next.js, Tailwind CSS, and headless CMS options.",
  "SEO-ready structures: schema markup, lightning-fast Core Web Vitals, and clean internal linking.",
  "Launch collateral—brand guidelines, social templates, and pitch decks—to keep messaging cohesive.",
  "Publishing playbooks so your team can update copy, blogs, and landing pages without developer queues.",
]

const faqs = [
  {
    q: "Do you migrate existing websites?",
    a: "Yes. We handle redirects, content cleanup, analytics preservation, and SEO audits so you retain rankings while refreshing the experience.",
  },
  {
    q: "Can you integrate booking engines or eCommerce?",
    a: "Absolutely. We implement WooCommerce, Shopify storefronts, Razorpay, Stripe, and custom booking widgets tailored to Roorkee service providers.",
  },
  {
    q: "Will the website be easy to maintain?",
    a: "We deliver CMS training, Loom handover videos, and component libraries so your marketing team can publish updates easily.",
  },
  {
    q: "Do you provide hosting and maintenance?",
    a: "Yes. Choose from managed hosting with Vercel or AWS plus optional maintenance retainers for security patches and new landing pages.",
  },
]

export default function WebsiteDesignRoorkeePage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Website Design Company in Roorkee</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Your website should be a revenue engine, not a brochure. Global ServiceX blends design thinking, persuasive
            copy, high-performance engineering, and <Link href="/marketing-agency-roorkee" className="text-yellow-600 font-semibold">marketing intelligence</Link> to create experiences that convert visitors into
            leads. We map user behavior, craft SEO-rich sitemaps, and mirror the tone of your offline brand assets so
            every touchpoint feels consistent. The same squad that builds your website can also manage <Link href="/digital-marketing-roorkee" className="text-yellow-600 font-semibold">SEO</Link> and
            automation, ensuring speed-to-lead stays competitive.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Support & Continuous Improvement</h2>
          <p>
            After go-live we monitor Core Web Vitals, crawl errors, and form submissions to spot friction early. Monthly
            CRO experiments and <Link href="/digital-marketing-roorkee" className="text-yellow-600 font-semibold">marketing insights</Link> inform new landing pages while our design ops team keeps the component
            library tidy so future iterations stay on brand.
          </p>
          <p>
            Clients can request on-site training in Roorkee or virtual workshops covering CMS usage, storytelling,
            accessibility, and analytics interpretation to ensure the website remains a living asset.
          </p>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">What You Receive</h2>
          <ul className="list-disc pl-5 space-y-2 text-base sm:text-lg leading-relaxed">
            {deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900">Industries We Design For</h2>
            <p>
              SaaS, professional services, manufacturing, hospitality, education, healthcare, real estate, and creative
              studios. We adapt the messaging hierarchy, CTA placement, and lead capture flows for each buyer persona.
            </p>
          </div>
          <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-3">
            <h2 className="text-2xl font-semibold text-gray-900">Tech Stack & Handover</h2>
            <p>
              Next.js, React, Tailwind CSS, Storybook, Sanity, Strapi, WordPress headless, and Webflow for rapid
              deployment. Each project ships with Git access, documentation, and a <Link href="/careers" className="text-yellow-600 font-semibold">training session</Link> for your team.
            </p>
          </div>
        </div>

        <div className="p-6 border border-gray-200 rounded-2xl shadow-sm bg-white space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900">Roorkee Local SEO Enhancements</h2>
          <p>
            We implement schema markup, NAP consistency, localized landing pages, and internal links pointing to the
            <Link href="/software-company-roorkee" className="text-yellow-600 font-semibold"> software</Link>, <Link href="/marketing-agency-roorkee" className="text-yellow-600 font-semibold">marketing</Link>, <Link href="/app-development-roorkee" className="text-yellow-600 font-semibold">app</Link>, and <Link href="/digital-marketing-roorkee" className="text-yellow-600 font-semibold">digital marketing</Link> hubs so you rank for every Roorkee keyword cluster.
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
            Discuss Your Website
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}

