import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Digital Agency in Roorkee | Digital Marketing & Web Development Agency",
  description: "Global ServiceX is a top digital agency in Roorkee, offering digital marketing, web development, SEO, social media marketing, and online branding services to businesses across India.",
  keywords: "digital agency in roorkee, digital marketing agency roorkee, web development agency roorkee, online marketing agency roorkee, digital services roorkee, internet marketing agency roorkee, digital transformation roorkee, online agency roorkee, digital solutions roorkee, web agency roorkee",
  openGraph: {
    title: "Digital Agency in Roorkee | Global ServiceX",
    description: "Leading digital agency in Roorkee providing digital marketing, web development, SEO, social media, and online branding services.",
    url: "https://globalservicex.in/digital-agency-in-roorkee",
  },
  alternates: {
    canonical: "https://globalservicex.in/digital-agency-in-roorkee",
  },
}

export default function DigitalAgencyRoorkee() {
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
            Digital Agency in Roorkee | Digital Marketing & Web Development Agency
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              Looking for a trusted <strong>digital agency in Roorkee</strong>? Global ServiceX is a leading digital 
              marketing and web development agency in Roorkee, Uttarakhand, providing comprehensive digital services 
              including online marketing, web design, SEO, social media marketing, and digital transformation to 
              businesses across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Why Choose Global ServiceX as Your Digital Agency in Roorkee?
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As a premier <strong>digital agency in Roorkee</strong>, we specialize in digital marketing strategies, 
            website development, search engine optimization, social media management, content marketing, 
            email marketing, online branding, and digital transformation. Our digital experts have helped 
              500+ businesses establish a strong online presence across Maharashtra, Delhi, Karnataka, Tamil Nadu, 
              Gujarat, Rajasthan, West Bengal, Uttar Pradesh, Madhya Pradesh, Punjab, Haryana, Bihar, Odisha, 
              Andhra Pradesh, Telangana, Kerala, Assam, Jharkhand, Chhattisgarh, Uttarakhand, Himachal Pradesh, 
              and all other Indian states.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Digital Agency Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
            <li><strong>Digital Marketing:</strong> SEO, social media, content marketing</li>
              <li><strong>Web Development:</strong> Custom websites, e-commerce, web applications</li>
              <li><strong>Search Engine Optimization:</strong> Organic traffic growth and Google rankings</li>
              <li><strong>Social Media Marketing:</strong> Facebook, Instagram, LinkedIn, Twitter campaigns</li>
              <li><strong>Online Branding:</strong> Brand identity, digital presence, reputation management</li>
              <li><strong>Digital Strategy:</strong> Digital transformation and online growth planning</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Digital Agency Serving All Indian States
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              While we are a <strong>digital agency in Roorkee</strong>, our digital services reach businesses in 
              Maharashtra (Mumbai, Pune, Nagpur), Delhi NCR, Karnataka (Bangalore), Tamil Nadu (Chennai), 
              Gujarat (Ahmedabad, Surat), Rajasthan (Jaipur, Udaipur), West Bengal (Kolkata), Uttar Pradesh (Lucknow, 
              Noida), Madhya Pradesh (Indore, Bhopal), Punjab (Chandigarh, Ludhiana), Haryana (Gurgaon, Faridabad), 
              Bihar (Patna), Odisha (Bhubaneswar), Andhra Pradesh (Hyderabad, Visakhapatnam), Telangana (Hyderabad), 
              Kerala (Kochi, Thiruvananthapuram), Assam (Guwahati), Jharkhand (Ranchi), Chhattisgarh (Raipur), 
              Uttarakhand (Dehradun, Haridwar, Roorkee), Himachal Pradesh (Shimla), and all states across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Digital Marketing Expertise
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our <strong>digital agency in Roorkee</strong> offers expertise in Google Analytics, Google Ads, 
              Facebook Ads Manager, LinkedIn Marketing, Instagram Marketing, YouTube Marketing, SEO tools, marketing 
              automation platforms, and web analytics. We provide data-driven digital strategies that deliver measurable 
              results and ROI for your business.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Contact the leading <strong>digital agency in Roorkee</strong> today for your digital marketing and web 
              development needs. We offer free digital consultations and customized digital marketing packages.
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

