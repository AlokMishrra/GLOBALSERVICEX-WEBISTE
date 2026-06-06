import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Terms and Conditions | Global ServiceX - Service Terms",
  description: "Terms and Conditions of Global ServiceX. Read our terms of service, user agreement, and legal terms for using our software development, marketing, and IT services.",
  keywords: "terms and conditions, terms of service, user agreement, legal terms, service terms, Global ServiceX terms, terms of use",
  openGraph: {
    title: "Terms and Conditions | Global ServiceX",
    description: "Terms and Conditions of Global ServiceX - Terms of service and user agreement.",
    url: "https://globalservicex.in/terms-and-conditions",
  },
  alternates: {
    canonical: "https://globalservicex.in/terms-and-conditions",
  },
}

export default function TermsAndConditions() {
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
            Terms and Conditions
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Agreement to Terms
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              By accessing or using Global ServiceX services, you agree to be bound by these Terms and Conditions. 
              If you disagree with any part of these terms, you may not access our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Services
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Global ServiceX provides software development, digital marketing, web development, mobile app development, 
              IT consulting, and related services. We reserve the right to modify, suspend, or discontinue any service 
              at any time without prior notice.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              User Responsibilities
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Users are responsible for:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Providing accurate and complete information</li>
              <li>Maintaining the security of their account credentials</li>
              <li>Complying with all applicable laws and regulations</li>
              <li>Not using our services for illegal or unauthorized purposes</li>
              <li>Respecting intellectual property rights</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Payment Terms
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Payment terms will be specified in individual service agreements. All fees are non-refundable unless 
              otherwise stated. We reserve the right to change our pricing at any time.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Intellectual Property
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              All content, features, and functionality of our services are owned by Global ServiceX and are protected 
              by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create 
              derivative works without our written permission.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Limitation of Liability
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Global ServiceX shall not be liable for any indirect, incidental, special, consequential, or punitive 
              damages resulting from your use or inability to use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Contact Information
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              For questions about these Terms and Conditions, please contact us:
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

