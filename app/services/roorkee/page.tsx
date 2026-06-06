import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Services in Roorkee | Professional Business Services",
  description: "Comprehensive business services in Roorkee: software development, digital marketing, web development, app development, SEO, branding, and IT solutions.",
  keywords: "services roorkee, business services roorkee, professional services roorkee, software services roorkee, marketing services roorkee, web services roorkee, IT services roorkee, roorkee business solutions",
  openGraph: {
    title: "Services in Roorkee | Global ServiceX",
    description: "Professional business services in Roorkee including software, marketing, web development, and IT solutions.",
    url: "https://globalservicex.in/services/roorkee",
  },
  alternates: {
    canonical: "https://globalservicex.in/services/roorkee",
  },
}

export default function ServicesRoorkeePage() {
  return (
    <>
      <Script id="redirect-script" strategy="afterInteractive">
        {`
          setTimeout(function() {
            window.location.href = '/';
          }, 4000);
        `}
      </Script>
      <div className="min-h-screen bg-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Services in Roorkee | Professional Business Services
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              Global ServiceX offers comprehensive <strong>services in Roorkee</strong> including software development, 
              digital marketing, web development, mobile app development, SEO services, branding, and IT consulting. 
              We are the trusted service provider for businesses in Roorkee, Uttarakhand.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Complete Service Portfolio in Roorkee
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our <strong>services in Roorkee</strong> cover all aspects of digital business transformation. We provide 
              software development services, digital marketing campaigns, website design and development, mobile 
              application development, search engine optimization, social media marketing, brand identity design, 
              e-commerce solutions, and IT consulting. We serve clients across all Indian states.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Key Services Available in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Custom Software Development</li>
              <li>Digital Marketing & SEO</li>
              <li>Web Design & Development</li>
              <li>Mobile App Development</li>
              <li>Branding & Graphic Design</li>
              <li>IT Consulting & Support</li>
            </ul>

            <p className="text-lg text-gray-700 mb-4">
              Contact us today to learn more about our <strong>services in Roorkee</strong>. We offer free consultations 
              and customized service packages.
            </p>

            <p className="text-center mt-8 text-gray-600">
              Redirecting to homepage in 4 seconds...
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

