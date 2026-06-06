import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Services in Uttarakhand | Software, Marketing & IT Solutions in Uttarakhand",
  description: "Global ServiceX provides software development, digital marketing, web development, app development, and IT services in Uttarakhand. Serving Dehradun, Haridwar, Roorkee, and all cities.",
  keywords: "services in uttarakhand, software company uttarakhand, marketing agency uttarakhand, web development uttarakhand, app development uttarakhand, IT services uttarakhand, digital marketing uttarakhand, dehradun services, haridwar services, roorkee services, uttarakhand business services",
  openGraph: {
    title: "Services in Uttarakhand | Global ServiceX",
    description: "Complete range of services in Uttarakhand including software development, digital marketing, web design, and IT solutions.",
    url: "https://globalservicex.in/uttarakhand",
  },
  alternates: {
    canonical: "https://globalservicex.in/uttarakhand",
  },
}

export default function UttarakhandPage() {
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
            Services in Uttarakhand | Software, Marketing & IT Solutions
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Uttarakhand</strong> businesses trust Global ServiceX for comprehensive software development, 
              digital marketing, web development, mobile app development, and IT services. We serve clients in Dehradun, 
              Haridwar, Roorkee, Rishikesh, Nainital, Haldwani, Rudrapur, and all cities across Uttarakhand.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Why Choose Global ServiceX in Uttarakhand?
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As a leading service provider in <strong>Uttarakhand</strong>, we offer software development, digital marketing, 
              web design, mobile app development, SEO services, branding, and IT consulting. Our team has successfully 
              completed 1000+ projects for clients in Dehradun, Haridwar, Roorkee, and across Maharashtra, Delhi, 
              Karnataka, Tamil Nadu, Gujarat, Rajasthan, West Bengal, Uttar Pradesh, Madhya Pradesh, Punjab, Haryana, 
              Bihar, Odisha, Andhra Pradesh, Telangana, Kerala, Assam, Jharkhand, Chhattisgarh, Uttarakhand, 
              Himachal Pradesh, and all Indian states.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Services in Uttarakhand
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Software Development & Custom Applications</li>
              <li>Digital Marketing & SEO Services</li>
              <li>Web Development & Website Design</li>
              <li>Mobile App Development (iOS & Android)</li>
              <li>Branding & Graphic Design</li>
              <li>IT Consulting & Technology Solutions</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Serving Uttarakhand and All Indian States
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              While we serve <strong>Uttarakhand</strong> (Dehradun, Haridwar, Roorkee, Rishikesh, Nainital, Haldwani, 
              Rudrapur), our services extend to businesses in Maharashtra (Mumbai, Pune, Nagpur), Delhi NCR, Karnataka 
              (Bangalore), Tamil Nadu (Chennai), Gujarat (Ahmedabad, Surat), Rajasthan (Jaipur, Udaipur), West Bengal 
              (Kolkata), Uttar Pradesh (Lucknow, Noida), Madhya Pradesh (Indore, Bhopal), Punjab (Chandigarh, Ludhiana), 
              Haryana (Gurgaon, Faridabad), Bihar (Patna), Odisha (Bhubaneswar), Andhra Pradesh (Hyderabad, 
              Visakhapatnam), Telangana (Hyderabad), Kerala (Kochi, Thiruvananthapuram), Assam (Guwahati), Jharkhand 
              (Ranchi), Chhattisgarh (Raipur), Himachal Pradesh (Shimla), and all states across India.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Contact us today for services in <strong>Uttarakhand</strong>. We offer free consultations and customized 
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

