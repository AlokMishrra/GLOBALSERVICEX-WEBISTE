import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Services in Madhya Pradesh | Software, Marketing & IT Solutions in Indore, Bhopal",
  description: "Global ServiceX provides software development, digital marketing, web development, and IT services in Madhya Pradesh. Serving Indore, Bhopal, Gwalior, Jabalpur, and all cities across Madhya Pradesh.",
  keywords: "services in madhya pradesh, software company madhya pradesh, marketing agency madhya pradesh, web development madhya pradesh, indore services, bhopal services, gwalior services, jabalpur services, IT services madhya pradesh, digital marketing madhya pradesh",
  openGraph: {
    title: "Services in Madhya Pradesh | Global ServiceX",
    description: "Complete range of services in Madhya Pradesh including software development, digital marketing, web design, and IT solutions.",
    url: "https://globalservicex.in/madhya-pradesh",
  },
  alternates: {
    canonical: "https://globalservicex.in/madhya-pradesh",
  },
}

export default function MadhyaPradeshPage() {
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
            Services in Madhya Pradesh | Software, Marketing & IT Solutions
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Madhya Pradesh</strong> businesses trust Global ServiceX for comprehensive software development, 
              digital marketing, web development, mobile app development, and IT services. We serve clients in Indore, 
              Bhopal, Gwalior, Jabalpur, Ujjain, and all cities across Madhya Pradesh.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Services in Madhya Pradesh
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As a leading service provider in <strong>Madhya Pradesh</strong>, we offer software development, digital marketing, 
              web design, mobile app development, SEO services, branding, and IT consulting. Our team serves businesses 
              in Indore, Bhopal, Gwalior, Jabalpur, Ujjain, and all cities across Madhya Pradesh.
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
              Contact us today for services in <strong>Madhya Pradesh</strong>. We offer free consultations and customized 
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

