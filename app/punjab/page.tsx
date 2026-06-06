import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Services in Punjab | Software, Marketing & IT Solutions in Chandigarh, Ludhiana",
  description: "Global ServiceX provides software development, digital marketing, web development, and IT services in Punjab. Serving Chandigarh, Ludhiana, Amritsar, Jalandhar, and all cities across Punjab.",
  keywords: "services in punjab, software company punjab, marketing agency punjab, web development punjab, chandigarh services, ludhiana services, amritsar services, jalandhar services, IT services punjab, digital marketing punjab",
  openGraph: {
    title: "Services in Punjab | Global ServiceX",
    description: "Complete range of services in Punjab including software development, digital marketing, web design, and IT solutions.",
    url: "https://globalservicex.in/punjab",
  },
  alternates: {
    canonical: "https://globalservicex.in/punjab",
  },
}

export default function PunjabPage() {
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
            Services in Punjab | Software, Marketing & IT Solutions
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Punjab</strong> businesses trust Global ServiceX for comprehensive software development, 
              digital marketing, web development, mobile app development, and IT services. We serve clients in Chandigarh, 
              Ludhiana, Amritsar, Jalandhar, Patiala, and all cities across Punjab.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Services in Punjab
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As a leading service provider in <strong>Punjab</strong>, we offer software development, digital marketing, 
              web design, mobile app development, SEO services, branding, and IT consulting. Our team serves businesses 
              in Chandigarh, Ludhiana, Amritsar, Jalandhar, Patiala, and all cities across Punjab.
            </p>

            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Software Development & Custom Applications</li>
              <li>Digital Marketing & SEO Services</li>
              <li>Web Development & Website Design</li>
              <li>Mobile App Development (iOS & Android)</li>
              <li>Branding & Graphic Design</li>
              <li>IT Consulting & Technology Solutions</li>
            </ul>

            <p className="text-lg text-gray-700 mb-4">
              Contact us today for services in <strong>Punjab</strong>. We offer free consultations and customized 
              solutions for businesses of all sizes.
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

