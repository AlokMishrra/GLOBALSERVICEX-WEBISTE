"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Award, Users, Clock, Globe, Rocket, TrendingUp, ChevronDown } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useContactPopup } from "@/hooks/use-contact-popup"

const stats = [
  { icon: Users, label: "Happy Clients", value: "500+" },
  { icon: Award, label: "Projects Completed", value: "1000+" },
  { icon: Clock, label: "Years Experience", value: "5+" },
  { icon: Globe, label: "Countries Served", value: "15+" },
]

const aboutImages = [
  { src: "/images/team.png", alt: "Global ServiceX software team in Roorkee", title: "Our Team", desc: "A passionate team driving your success" },
  { src: "/images/branding.png", alt: "Branding agency work by Global ServiceX", title: "Branding", desc: "Building memorable brands for growth" },
  { src: "/images/marketing.png", alt: "Marketing strategy at Global ServiceX Roorkee", title: "Marketing", desc: "Innovative marketing for digital impact" },
]

const processSteps = [
  {
    title: "Align & Onboard",
    description:
      "Discovery sprints, analytics reviews, and Roorkee market research ensure Global ServiceX captures your KPIs, compliance needs, and buyer journeys before a single line of code or creative asset is produced.",
    icon: Target,
  },
  {
    title: "Build & Launch",
    description:
      "UX flows, content matrices, and secure architectures guide development. Our engineers, designers, and marketers ship apps, websites, and campaigns in the same sprint cadence for seamless launches.",
    icon: Rocket,
  },
  {
    title: "Optimize & Scale",
    description:
      "Once live, we layer SEO, CRO, automation, and performance dashboards so you see measurable growth across Roorkee and beyond—complete with proactive support and roadmap planning.",
    icon: TrendingUp,
  },
]

const faqItems = [
  {
    q: "How quickly can you kick off a project?",
    a: "Discovery workshops can begin within five business days. After aligning on scope and KPIs, we launch sprint zero with dedicated product, design, engineering, and marketing leads.",
  },
  {
    q: "Do you work with both startups and enterprises?",
    a: "Yes. We support bootstrapped founders building MVPs, growing SMEs that need integrations, and enterprises that require SLAs, documentation, and compliance reviews.",
  },
  {
    q: "What post-launch support do you provide?",
    a: "Every engagement includes structured hypercare, uptime monitoring, analytics reviews, training sessions, and flexible retainers for new feature requests.",
  },
  {
    q: "Can you collaborate with our in-house teams?",
    a: "Absolutely. We integrate into your existing workflows, share repositories, and maintain transparent communication channels with internal developers or marketing partners.",
  },
  {
    q: "How do you measure marketing ROI?",
    a: "We consolidate ad accounts, CRMs, and analytics into live dashboards that track leads, pipeline, revenue, and retention so every experiment is tied to outcomes.",
  },
]

export default function About() {
  const router = useRouter()
  const { openPopup } = useContactPopup()
  const [customers, setCustomers] = useState(500)
  const [deliveries, setDeliveries] = useState(1000)
  const [imgIdx, setImgIdx] = useState(0)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  useEffect(() => {
    const customerInterval = setInterval(() => setCustomers((c) => c + Math.floor(Math.random() * 3)), 2000)
    const deliveryInterval = setInterval(() => setDeliveries((d) => d + Math.floor(Math.random() * 5)), 2500)
    const imageInterval = setInterval(() => setImgIdx((idx) => (idx + 1) % aboutImages.length), 2000)
    return () => {
      clearInterval(customerInterval)
      clearInterval(deliveryInterval)
      clearInterval(imageInterval)
    }
  }, [])

  return (
    <section id="about" className="py-10 sm:py-14 bg-[#fafbfc] relative overflow-hidden animate-fadein opacity-0 translate-y-8 transition-all duration-1000">
      {/* Floating Circles for 2D effect */}
      <div className="absolute top-10 left-1/3 w-24 h-24 sm:w-32 sm:h-32 bg-yellow-300 rounded-full opacity-60 blur-2xl z-0" />
      <div className="absolute bottom-0 left-0 w-28 h-28 sm:w-40 sm:h-40 bg-blue-200 rounded-full opacity-40 blur-2xl z-0" />
      <div className="absolute top-0 right-0 w-28 h-28 sm:w-40 sm:h-40 bg-yellow-100 rounded-full opacity-40 blur-2xl z-0" />
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Title & Subtitle */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4">Why Choose Global ServiceX?</h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Roorkee founders and enterprises pick Global ServiceX because we blend strategy, creative, and engineering in
            one sprint-ready team. You get transparent roadmaps, frequent demos, and measurable outcomes whether we are
            launching a mobile app, scaling automation, or orchestrating a full-funnel marketing campaign. Learn more
            about{" "}
            <Link href="/" className="text-yellow-600 underline font-semibold">
              Global ServiceX
            </Link>
            .
          </p>
        </div>
        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-16">
          {/* Left: Image with overlay */}
          <div className="relative w-full max-w-xl lg:w-1/2 rounded-3xl overflow-hidden shadow-xl bg-white mb-6 lg:mb-0">
            <Image
              src={aboutImages[imgIdx].src}
              alt={aboutImages[imgIdx].alt}
              width={700}
              height={400}
              className="object-cover w-full h-[220px] xs:h-[260px] sm:h-[320px] md:h-[340px] lg:h-[400px] transition-all duration-700"
              priority
            />
            {/* Overlay text */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4 sm:p-6">
              <h3 className="text-white text-lg sm:text-2xl font-bold mb-1">{aboutImages[imgIdx].title}</h3>
              <p className="text-white text-xs sm:text-base">{aboutImages[imgIdx].desc}</p>
            </div>
            {/* Floating circle */}
            <div className="absolute -top-8 -right-8 w-14 h-14 sm:w-24 sm:h-24 bg-yellow-300 rounded-full opacity-90 z-10" />
            <div className="absolute -bottom-6 -left-6 w-12 h-12 sm:w-20 sm:h-20 bg-blue-300 rounded-full opacity-60 z-10" />
          </div>
          {/* Right: Stats grid */}
          <div className="flex-1 w-full lg:w-1/2 flex flex-col gap-4 sm:gap-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <div className="bg-white rounded-2xl shadow-md flex items-center gap-3 sm:gap-4 p-3 sm:p-6">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-200 p-2 sm:p-3 rounded-xl">
                  <Users className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-gray-900">4+</div>
                  <div className="text-gray-500 text-xs sm:text-sm">Years Experience</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-md flex items-center gap-3 sm:gap-4 p-3 sm:p-6">
                <div className="bg-gradient-to-br from-orange-400 to-yellow-200 p-2 sm:p-3 rounded-xl">
                  <Award className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-gray-900">50+</div>
                  <div className="text-gray-500 text-xs sm:text-sm">Successful Projects</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-md flex items-center gap-3 sm:gap-4 p-3 sm:p-6">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-200 p-2 sm:p-3 rounded-xl">
                  <Clock className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-gray-900">14</div>
                  <div className="text-gray-500 text-xs sm:text-sm">Specialists Onboard</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-md flex items-center gap-3 sm:gap-4 p-3 sm:p-6">
                <div className="bg-gradient-to-br from-orange-400 to-yellow-200 p-2 sm:p-3 rounded-xl">
                  <Globe className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-gray-900">8+</div>
                  <div className="text-gray-500 text-xs sm:text-sm">Industries Served</div>
                </div>
              </div>
            </div>
            <div className="space-y-3 mt-4">
              {[
                "Fast delivery without sacrificing code quality thanks to automated testing and CI/CD.",
                "Affordable pricing models tailored for startups, SMEs, and enterprises in Roorkee.",
                "Professional support with a dedicated success manager, escalation path, and maintenance calendar.",
                "Transparent sprint plans, KPI dashboards, and documentation for every release.",
                "Strategic guidance on branding, content, and performance marketing to complement tech builds.",
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-yellow-500"></span>
                  <p className="text-gray-600 text-sm sm:text-base">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 space-y-6 bg-white/80 rounded-3xl shadow-2xl p-6 sm:p-10 border border-yellow-100 text-center relative overflow-hidden">
          <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-yellow-200 via-yellow-400 to-blue-200 opacity-30 animate-[spin_6s_linear_infinite]" />
          <div className="relative space-y-2 p-4 rounded-2xl bg-yellow-50 border border-yellow-200 inline-block">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our 3-Step Onboard-to-Result Process</h2>
            <p className="text-base sm:text-lg text-gray-600">
              Every Global ServiceX engagement follows a proven framework that keeps Roorkee founders, enterprise leaders,
              and internal teams aligned from kickoff to measurable results.
            </p>
          </div>
          <div className="relative grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.title}
                  className="relative overflow-hidden p-6 rounded-3xl border border-yellow-200 bg-white backdrop-blur shadow-lg hover:shadow-yellow-300 hover:-translate-y-1 transition-all duration-300 text-left"
                >
                  <div className="absolute inset-0 opacity-15 bg-gradient-to-br from-yellow-200 via-white to-blue-100" />
                  <div className="relative flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center shadow-inner">
                        <Icon className="w-6 h-6 text-yellow-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                        Step {index + 1}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full border border-yellow-100">
                      Global ServiceX
                    </span>
                  </div>
                  <h3 className="relative text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="relative text-gray-600 text-sm sm:text-base leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <button
            onClick={openPopup}
            className="inline-flex items-center px-6 py-3 rounded-2xl bg-yellow-500 text-black font-semibold shadow-lg hover:bg-yellow-600 transition-all duration-300 focus:ring-2 focus:ring-yellow-400 animate-pulse"
          >
            Book Consultancy
          </button>
          <Link
            href="/careers?tab=opportunities"
            className="inline-flex items-center px-6 py-3 rounded-2xl border border-yellow-500 text-yellow-700 font-semibold hover:bg-yellow-50 transition-all duration-300 focus:ring-2 focus:ring-yellow-400"
          >
            Explore Opportunities
          </Link>
        </div>
        <div className="mt-10 bg-white rounded-3xl shadow-lg p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="divide-y divide-gray-200">
            {faqItems.map((item, index) => {
              const isOpen = activeFaq === index
              return (
                <div key={item.q}>
                  <button
                    className="w-full flex items-center justify-between py-4 text-left"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                  >
                    <span className="font-semibold text-gray-900">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-40 pb-4" : "max-h-0"
                    }`}
                  >
                    <p className="text-gray-600 text-sm sm:text-base">{item.a}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

