import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "Social Media Marketing Services – Global ServiceX",
  description:
    "Global ServiceX crafts scroll-stopping social media marketing loved by customers: reels, carousels, influencer collaborations, and community management.",
  alternates: {
    canonical: "https://globalservicex.in/social-media-marketing",
  },
}

const services = [
  {
    title: "Content Systems",
    detail:
      "Editorial calendars, creative templates, and brand-safe copywriting keep Instagram, LinkedIn, YouTube Shorts, and Facebook feeds consistent.",
  },
  {
    title: "Community & Influencers",
    detail:
      "We manage creator partnerships, UGC briefs, and community response playbooks so conversations stay on-message and timely.",
  },
  {
    title: "Paid Amplification",
    detail:
      "Always-on paid social campaigns, lookalike audiences, and conversion tracking transform engagement into qualified leads and sales.",
  },
]

const faqs = [
  {
    q: "Do you handle asset production?",
    a: "Yes. Global ServiceX designs static posts, motion graphics, reels, and story templates that reflect your brand voice and business goals.",
  },
  {
    q: "Can you work with in-house teams?",
    a: "We collaborate with marketing teams to share calendars, provide training, and plug into existing approval workflows.",
  },
  {
    q: "How do you measure success?",
    a: "We track reach, engagement, follower quality, lead volume, and revenue attribution so social media proves business value.",
  },
]

export default function SocialMediaMarketingPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Social Media Marketing Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            Our social media strategists plan, produce, and amplify content that customers love. By combining data,
            storytelling, and rapid experimentation, Global ServiceX turns likes into loyal fans and buyers.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((item) => (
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
            Plan Social Campaigns
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





