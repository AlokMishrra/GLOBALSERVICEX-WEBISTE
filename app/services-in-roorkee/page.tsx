import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Services in Roorkee | Software, Marketing, Web Development & IT Services",
  description: "Comprehensive services in Roorkee: software development, digital marketing, web development, app development, SEO, branding, and IT solutions. Serving businesses across India.",
  keywords: "services in roorkee, software services roorkee, marketing services roorkee, web development roorkee, app development roorkee, IT services roorkee, digital services roorkee, business services roorkee, professional services roorkee, tech services roorkee",
  openGraph: {
    title: "Services in Roorkee | Global ServiceX",
    description: "Complete range of services in Roorkee including software development, digital marketing, web design, app development, and IT solutions.",
    url: "https://globalservicex.in/services-in-roorkee",
  },
  alternates: {
    canonical: "https://globalservicex.in/services-in-roorkee",
  },
}

export default function ServicesInRoorkee() {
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
            Services in Roorkee | Software, Marketing, Web Development & IT Services
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              Looking for comprehensive <strong>services in Roorkee</strong>? Global ServiceX offers a complete range 
              of professional services including software development, digital marketing, web development, mobile app 
              development, SEO services, branding, and IT solutions to businesses in Roorkee and across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Complete Range of Services in Roorkee
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our <strong>services in Roorkee</strong> cover all aspects of digital transformation and business growth. 
              We provide software development services, digital marketing services, web design and development, mobile 
              application development, search engine optimization, social media marketing, brand identity design, 
              e-commerce solutions, cloud services, and IT consulting. We serve clients across Maharashtra, Delhi, 
              Karnataka, Tamil Nadu, Gujarat, Rajasthan, West Bengal, Uttar Pradesh, Madhya Pradesh, Punjab, 
              Haryana, Bihar, Odisha, Andhra Pradesh, Telangana, Kerala, Assam, Jharkhand, Chhattisgarh, 
              Uttarakhand, Himachal Pradesh, and all Indian states.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Software Development Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Custom Software Development</li>
              <li>Web Application Development</li>
              <li>Mobile App Development (iOS & Android)</li>
              <li>E-commerce Platform Development</li>
              <li>Enterprise Software Solutions</li>
              <li>API Development & Integration</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Digital Marketing Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Search Engine Optimization (SEO)</li>
              <li>Social Media Marketing</li>
              <li>Content Marketing & Blog Writing</li>
              <li>Email Marketing Campaigns</li>
              <li>Online Reputation Management</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Web & Design Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Website Design & Development</li>
              <li>Responsive Web Design</li>
              <li>UI/UX Design</li>
              <li>Brand Identity & Logo Design</li>
              <li>Graphic Design Services</li>
              <li>Website Maintenance & Support</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Services Available Across All Indian States
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our <strong>services in Roorkee</strong> are available to businesses in Maharashtra (Mumbai, Pune, Nagpur), 
              Delhi NCR, Karnataka (Bangalore), Tamil Nadu (Chennai), Gujarat (Ahmedabad, Surat), Rajasthan (Jaipur, 
              Udaipur), West Bengal (Kolkata), Uttar Pradesh (Lucknow, Noida), Madhya Pradesh (Indore, Bhopal), 
              Punjab (Chandigarh, Ludhiana), Haryana (Gurgaon, Faridabad), Bihar (Patna), Odisha (Bhubaneswar), 
              Andhra Pradesh (Hyderabad, Visakhapatnam), Telangana (Hyderabad), Kerala (Kochi, Thiruvananthapuram), 
              Assam (Guwahati), Jharkhand (Ranchi), Chhattisgarh (Raipur), Uttarakhand (Dehradun, Haridwar, Roorkee), 
              Himachal Pradesh (Shimla), and all states in India.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Contact us today to learn more about our <strong>services in Roorkee</strong>. We offer free consultations 
              and customized service packages tailored to your business needs.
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

