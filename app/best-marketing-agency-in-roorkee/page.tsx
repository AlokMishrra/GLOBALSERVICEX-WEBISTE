import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Best Marketing Agency in Roorkee | Digital Marketing & SEO Services",
  description: "Global ServiceX is the best marketing agency in Roorkee, offering digital marketing, SEO, social media marketing, PPC, and branding services. Trusted by 500+ businesses across India.",
  keywords: "best marketing agency in roorkee, marketing agency roorkee, digital marketing roorkee, SEO services roorkee, social media marketing roorkee, PPC advertising roorkee, content marketing roorkee, online marketing roorkee, marketing company roorkee, advertising agency roorkee",
  openGraph: {
    title: "Best Marketing Agency in Roorkee | Global ServiceX",
    description: "Leading digital marketing agency in Roorkee providing SEO, social media marketing, PPC, content marketing, and branding services.",
    url: "https://globalservicex.in/best-marketing-agency-in-roorkee",
  },
  alternates: {
    canonical: "https://globalservicex.in/best-marketing-agency-in-roorkee",
  },
}

export default function BestMarketingAgencyRoorkee() {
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
            Best Marketing Agency in Roorkee | Digital Marketing & SEO Services
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              Looking for the <strong>best marketing agency in Roorkee</strong>? Global ServiceX is the premier 
              digital marketing agency in Roorkee, Uttarakhand, delivering comprehensive marketing solutions, SEO 
              services, social media marketing, and brand development to businesses across India.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Why Choose Global ServiceX as Your Marketing Agency in Roorkee?
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              As the <strong>best marketing agency in Roorkee</strong>, we specialize in digital marketing, search 
              engine optimization (SEO), pay-per-click (PPC) advertising, social media marketing, content marketing, 
              email marketing, and brand strategy. Our marketing experts have helped 500+ businesses grow their online 
              presence across Maharashtra, Delhi, Karnataka, Tamil Nadu, Gujarat, Rajasthan, West Bengal, 
              Uttar Pradesh, Madhya Pradesh, Punjab, Haryana, Bihar, Odisha, Andhra Pradesh, Telangana, Kerala, 
              Assam, Jharkhand, Chhattisgarh, Uttarakhand, Himachal Pradesh, and all other Indian states.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Our Marketing Services in Roorkee
            </h2>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li><strong>Search Engine Optimization (SEO):</strong> Improve your Google rankings and organic traffic</li>
              <li><strong>Pay-Per-Click (PPC) Advertising:</strong> Google Ads, Facebook Ads, and social media advertising</li>
              <li><strong>Social Media Marketing:</strong> Facebook, Instagram, LinkedIn, Twitter marketing</li>
              <li><strong>Content Marketing:</strong> Blog writing, content strategy, and content creation</li>
              <li><strong>Email Marketing:</strong> Newsletter campaigns and email automation</li>
              <li><strong>Brand Development:</strong> Brand identity, logo design, and brand strategy</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Best Marketing Agency Serving All Indian States
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              While we are the <strong>best marketing agency in Roorkee</strong>, our marketing services reach businesses 
              in Maharashtra (Mumbai, Pune, Nagpur), Delhi NCR, Karnataka (Bangalore), Tamil Nadu (Chennai), 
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
              Our <strong>marketing agency in Roorkee</strong> offers expertise in Google Analytics, Google Ads, 
              Facebook Business Manager, LinkedIn Ads, Instagram Marketing, YouTube Marketing, SEO tools, email 
              marketing platforms, and marketing automation. We provide data-driven marketing strategies that deliver 
              measurable ROI for your business.
            </p>

            <p className="text-lg text-gray-700 mb-4">
              Contact the <strong>best marketing agency in Roorkee</strong> today for your digital marketing needs. 
              We offer free marketing consultations and customized marketing packages for businesses of all sizes.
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

