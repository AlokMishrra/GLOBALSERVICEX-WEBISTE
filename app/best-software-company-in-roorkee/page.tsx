import type { Metadata } from "next"
import { useEffect } from "react"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Best Software Company in Roorkee | Top IT Solutions & Development Services",
  description: "Global ServiceX is the best software company in Roorkee, offering custom software development, web applications, mobile apps, and IT solutions. Trusted by 500+ clients across India.",
  keywords: "best software company in roorkee, software company roorkee, top software development roorkee, IT company roorkee, custom software roorkee, web development roorkee, app development roorkee, software solutions roorkee, best IT company roorkee, software services roorkee",
  openGraph: {
    title: "Best Software Company in Roorkee | Global ServiceX",
    description: "Leading software development company in Roorkee providing custom software, web apps, mobile applications, and IT solutions.",
    url: "https://globalservicex.in/best-software-company-in-roorkee",
  },
  alternates: {
    canonical: "https://globalservicex.in/best-software-company-in-roorkee",
  },
}

export default function BestSoftwareCompanyRoorkee() {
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
            Best Software Company in Roorkee | Top IT Solutions & Development Services
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              Looking for the <strong>best software company in Roorkee</strong>? Global ServiceX stands out as the premier 
              software development company in Roorkee, Uttarakhand, delivering cutting-edge software solutions, custom 
              applications, and IT services to businesses across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Why Choose Global ServiceX as Your Software Company in Roorkee?
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As the <strong>best software company in Roorkee</strong>, we specialize in custom software development, 
              web application development, mobile app development, and enterprise IT solutions. Our team of expert 
              developers and software engineers has successfully delivered 1000+ projects for clients across 
              Maharashtra, Delhi, Karnataka, Tamil Nadu, Gujarat, Rajasthan, West Bengal, Uttar Pradesh, 
              Madhya Pradesh, Punjab, Haryana, Bihar, Odisha, Andhra Pradesh, Telangana, Kerala, Assam, 
              Jharkhand, Chhattisgarh, Uttarakhand, Himachal Pradesh, and all other states in India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Software Development Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li><strong>Custom Software Development:</strong> Tailored software solutions for your business needs</li>
              <li><strong>Web Application Development:</strong> Responsive, scalable web applications</li>
              <li><strong>Mobile App Development:</strong> iOS and Android applications</li>
              <li><strong>Enterprise Software Solutions:</strong> Business process automation and management systems</li>
              <li><strong>E-commerce Development:</strong> Online stores and marketplace solutions</li>
              <li><strong>Cloud Solutions:</strong> Cloud migration and SaaS development</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Best Software Company Serving All Indian States
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              While we are the <strong>best software company in Roorkee</strong>, our services extend across all Indian states 
              including Maharashtra (Mumbai, Pune, Nagpur), Delhi NCR, Karnataka (Bangalore), Tamil Nadu (Chennai), 
              Gujarat (Ahmedabad, Surat), Rajasthan (Jaipur, Udaipur), West Bengal (Kolkata), Uttar Pradesh (Lucknow, 
              Noida), Madhya Pradesh (Indore, Bhopal), Punjab (Chandigarh, Ludhiana), Haryana (Gurgaon, Faridabad), 
              Bihar (Patna), Odisha (Bhubaneswar), Andhra Pradesh (Hyderabad, Visakhapatnam), Telangana (Hyderabad), 
              Kerala (Kochi, Thiruvananthapuram), Assam (Guwahati), Jharkhand (Ranchi), Chhattisgarh (Raipur), 
              Uttarakhand (Dehradun, Haridwar, Roorkee), Himachal Pradesh (Shimla), and more.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Software Development Expertise
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our <strong>software company in Roorkee</strong> offers expertise in multiple technologies including 
              React, Node.js, Python, Java, PHP, .NET, Angular, Vue.js, Flutter, React Native, and more. We 
              provide end-to-end software development services from consultation to deployment and maintenance.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Contact the <strong>best software company in Roorkee</strong> today for your software development needs. 
              We offer free consultations and competitive pricing for all software projects.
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

