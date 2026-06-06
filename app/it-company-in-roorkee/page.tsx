import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "IT Company in Roorkee | Information Technology Services & Solutions",
  description: "Global ServiceX is a leading IT company in Roorkee, providing IT services, software solutions, cloud services, IT consulting, and technology solutions to businesses across India.",
  keywords: "IT company in roorkee, IT services roorkee, information technology roorkee, IT solutions roorkee, IT consulting roorkee, tech company roorkee, IT support roorkee, software company roorkee, technology services roorkee, IT infrastructure roorkee",
  openGraph: {
    title: "IT Company in Roorkee | Global ServiceX",
    description: "Leading IT company in Roorkee providing comprehensive IT services, software solutions, cloud services, and technology consulting.",
    url: "https://globalservicex.in/it-company-in-roorkee",
  },
  alternates: {
    canonical: "https://globalservicex.in/it-company-in-roorkee",
  },
}

export default function ITCompanyRoorkee() {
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
            IT Company in Roorkee | Information Technology Services & Solutions
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              Looking for a reliable <strong>IT company in Roorkee</strong>? Global ServiceX is a leading information 
              technology company in Roorkee, Uttarakhand, delivering comprehensive IT services, software solutions, 
              cloud computing, IT infrastructure, and technology consulting to businesses across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Why Choose Global ServiceX as Your IT Company in Roorkee?
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As a premier <strong>IT company in Roorkee</strong>, we provide end-to-end IT services including software 
              development, IT infrastructure management, cloud migration, cybersecurity, network solutions, database 
              management, IT consulting, and technology support. Our IT experts have successfully implemented solutions 
              for clients across Maharashtra, Delhi, Karnataka, Tamil Nadu, Gujarat, Rajasthan, West Bengal, 
              Uttar Pradesh, Madhya Pradesh, Punjab, Haryana, Bihar, Odisha, Andhra Pradesh, Telangana, Kerala, 
              Assam, Jharkhand, Chhattisgarh, Uttarakhand, Himachal Pradesh, and all other Indian states.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our IT Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li><strong>IT Consulting:</strong> Strategic technology planning and IT roadmap development</li>
              <li><strong>Software Development:</strong> Custom software solutions and enterprise applications</li>
              <li><strong>Cloud Services:</strong> Cloud migration, AWS, Azure, Google Cloud solutions</li>
              <li><strong>IT Infrastructure:</strong> Server management, network setup, and IT support</li>
              <li><strong>Cybersecurity:</strong> Security audits, data protection, and compliance</li>
              <li><strong>Database Management:</strong> Database design, optimization, and maintenance</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              IT Company Serving All Indian States
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              While we are an <strong>IT company in Roorkee</strong>, our IT services extend to businesses in 
              Maharashtra (Mumbai, Pune, Nagpur), Delhi NCR, Karnataka (Bangalore), Tamil Nadu (Chennai), 
              Gujarat (Ahmedabad, Surat), Rajasthan (Jaipur, Udaipur), West Bengal (Kolkata), Uttar Pradesh (Lucknow, 
              Noida), Madhya Pradesh (Indore, Bhopal), Punjab (Chandigarh, Ludhiana), Haryana (Gurgaon, Faridabad), 
              Bihar (Patna), Odisha (Bhubaneswar), Andhra Pradesh (Hyderabad, Visakhapatnam), Telangana (Hyderabad), 
              Kerala (Kochi, Thiruvananthapuram), Assam (Guwahati), Jharkhand (Ranchi), Chhattisgarh (Raipur), 
              Uttarakhand (Dehradun, Haridwar, Roorkee), Himachal Pradesh (Shimla), and all states across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Technology Expertise
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our <strong>IT company in Roorkee</strong> offers expertise in modern technologies including cloud 
              computing (AWS, Azure, GCP), DevOps, containerization, microservices architecture, API development, 
              data analytics, business intelligence, and enterprise software solutions. We stay updated with the latest 
              IT trends and best practices.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Contact the leading <strong>IT company in Roorkee</strong> today for your technology needs. We offer 
              free IT consultations and scalable IT solutions for businesses of all sizes.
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

