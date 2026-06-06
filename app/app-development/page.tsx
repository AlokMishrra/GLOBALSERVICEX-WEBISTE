import AutoRedirect from "@/components/auto-redirect"
import Link from "next/link"

export const metadata = {
  title: "App Development Services – Global ServiceX",
  description:
    "Global ServiceX builds app development projects customers love: native Android/iOS, cross-platform, UX research, and post-launch growth.",
  alternates: {
    canonical: "https://globalservicex.in/app-development",
  },
}

const capabilities = [
  {
    title: "Product Strategy",
    detail:
      "Market research, feature roadmaps, monetization planning, and analytics instrumentation keep apps aligned with business goals.",
  },
  {
    title: "Design & Engineering",
    detail:
      "Human-centered UX, pixel-perfect UI, native and cross-platform code, plus QA automation for reliable releases.",
  },
  {
    title: "Growth & Support",
    detail:
      "App Store Optimization, performance monitoring, marketing automation, and continuous delivery for ongoing success.",
  },
]

const faqs = [
  {
    q: "Do you build both native and cross-platform apps?",
    a: "Yes. We implement Swift, Kotlin, Flutter, and React Native based on performance, timeline, and team preferences.",
  },
  {
    q: "Can you integrate third-party services?",
    a: "We connect payment gateways, analytics, chat, IoT, and enterprise APIs with secure authentication and monitoring.",
  },
  {
    q: "How do you handle handover?",
    a: "Source control access, documentation, training, and optional maintenance retainers make transitions seamless.",
  },
]

export default function AppDevelopmentPage() {
  return (
    <div className="bg-white">
      <AutoRedirect delay={4500} />
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-gray-800">
        <div className="space-y-4">
          <span className="text-sm uppercase tracking-wide text-yellow-600 font-semibold">Global ServiceX</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">App Development Services</h1>
          <p className="text-base sm:text-lg leading-relaxed">
            From MVPs to enterprise mobility projects, Global ServiceX builds apps that delight customers and generate
            real business value.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {capabilities.map((item) => (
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
            Discuss Your App
          </Link>
          <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl border border-gray-300 text-gray-800 font-semibold">
            Back to Homepage
          </Link>
        </div>
      </section>
    </div>
  )
}





