import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Branding Services – Global ServiceX",
  description:
    "Global ServiceX crafts branding services customers love: strategy, visual identity, messaging, and collateral for consistent storytelling.",
  alternates: {
    canonical: "https://globalservicex.in/branding-services",
  },
}

const deliverables = [
  {
    title: "Brand Strategy",
    detail:
      "Positioning workshops, audience research, tone-of-voice guidelines, and messaging frameworks aligned to your growth goals.",
  },
  {
    title: "Visual Identity",
    detail:
      "Logo suites, typography, color palettes, iconography, and UI kits that translate from print to digital with ease.",
  },
  {
    title: "Campaign Assets",
    detail:
      "Pitch decks, brochures, packaging, social templates, and video storyboards so every touchpoint feels premium.",
  },
]

const faqs = [
  {
    q: "Can you refresh existing brands?",
    a: "Yes. Global ServiceX evolves legacy visuals and messaging while preserving equity, ensuring a smooth transition.",
  },
  {
    q: "Do you provide brand manuals?",
    a: "Every engagement ships with comprehensive style guides, asset libraries, and usage rules to keep teams aligned.",
  },
  {
    q: "Can branding and marketing run together?",
    a: "Absolutely. Our creative studio works closely with the marketing squad so new identities launch with campaigns ready.",
  },
]

export default function BrandingServicesPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Branding Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            We craft magnetic brands that customers love. From strategic foundations to launch assets, Global ServiceX
            ensures every impression tells a consistent story.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {deliverables.map((item) => (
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
            Craft Your Brand
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





