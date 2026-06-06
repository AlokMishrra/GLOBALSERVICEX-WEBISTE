import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Disclaimer | Global ServiceX - Legal Disclaimer",
  description: "Disclaimer of Global ServiceX. Read our legal disclaimer regarding software development, digital marketing, IT services, and website information accuracy.",
  keywords: "disclaimer, legal disclaimer, service disclaimer, Global ServiceX disclaimer, liability disclaimer, information disclaimer",
  openGraph: {
    title: "Disclaimer | Global ServiceX",
    description: "Legal Disclaimer of Global ServiceX - Information accuracy and liability limitations.",
    url: "https://globalservicex.in/disclaimer",
  },
  alternates: {
    canonical: "https://globalservicex.in/disclaimer",
  },
}

export default function Disclaimer() {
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
            Disclaimer
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              General Information
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              The information on this website is provided on an "as is" basis. Global ServiceX makes no representations 
              or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, 
              or availability of the information, products, services, or related graphics contained on this website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              No Warranty
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Global ServiceX does not warrant that:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>The website will be available at all times or be error-free</li>
              <li>The information provided is accurate, complete, or current</li>
              <li>Our services will meet your specific requirements</li>
              <li>Results from our services are guaranteed</li>
              <li>Third-party services or links are reliable or secure</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Limitation of Liability
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              In no event shall Global ServiceX be liable for any direct, indirect, incidental, special, consequential, 
              or punitive damages, including but not limited to loss of profits, data, or business opportunities, 
              arising out of or in connection with the use of our website or services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Service Results
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              While we strive to deliver high-quality services, results may vary based on individual circumstances, 
              market conditions, and other factors beyond our control. Past performance does not guarantee future results. 
              We do not guarantee specific outcomes from our software development, digital marketing, or IT services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Third-Party Links
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our website may contain links to third-party websites. We have no control over the nature, content, and 
              availability of those sites. The inclusion of any links does not necessarily imply a recommendation or 
              endorse the views expressed within them.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Professional Advice
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              The information provided on this website is for general informational purposes only and should not be 
              considered as professional advice. You should consult with qualified professionals for specific advice 
              tailored to your situation.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Contact Information
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              For questions about this disclaimer, please contact us:
            </p>
            <p className="text-lg text-gray-700 mb-4">
              <strong>Email:</strong> info@globalservicex.in<br />
              <strong>Phone:</strong> +91 7248316506<br />
              <strong>Address:</strong> Dehradun Road, Roorkee, Uttarakhand 247667, India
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

