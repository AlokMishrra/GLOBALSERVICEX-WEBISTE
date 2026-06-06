import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Refund Policy | Global ServiceX - Money Back Guarantee",
  description: "Refund Policy of Global ServiceX. Learn about our refund process, money-back guarantee, and cancellation policy for software development, marketing, and IT services.",
  keywords: "refund policy, money back guarantee, refund, cancellation policy, return policy, Global ServiceX refund, service refund",
  openGraph: {
    title: "Refund Policy | Global ServiceX",
    description: "Refund Policy of Global ServiceX - Money-back guarantee and refund process.",
    url: "https://globalservicex.in/refund-policy",
  },
  alternates: {
    canonical: "https://globalservicex.in/refund-policy",
  },
}

export default function RefundPolicy() {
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
            Refund Policy
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Refund Eligibility
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Global ServiceX offers refunds under specific circumstances. Refund requests must be submitted within 
              30 days of service delivery or project completion. Refunds are evaluated on a case-by-case basis and 
              subject to the terms outlined in individual service agreements.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Eligible Refund Scenarios
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Refunds may be considered in the following situations:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Service not delivered as per agreed specifications</li>
              <li>Project cancellation before work commencement (subject to terms)</li>
              <li>Technical issues preventing service delivery</li>
              <li>Duplicate payments or billing errors</li>
              <li>Service cancellation within 24 hours of purchase (for certain services)</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Non-Refundable Services
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              The following are generally non-refundable:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Services already delivered and accepted by the client</li>
              <li>Custom development work after project completion</li>
              <li>Digital products and downloadable content</li>
              <li>Consultation fees for completed sessions</li>
              <li>Third-party service fees and charges</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Refund Process
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              To request a refund:
            </p>
            <ol className="list-decimal pl-6 mb-4 space-y-2 text-gray-700">
              <li>Contact us via email or phone with your refund request</li>
              <li>Provide relevant documentation and reason for refund</li>
              <li>Our team will review your request within 5-7 business days</li>
              <li>If approved, refunds will be processed within 10-15 business days</li>
              <li>Refunds will be issued to the original payment method</li>
            </ol>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Partial Refunds
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              In some cases, partial refunds may be issued based on the work completed, time invested, and resources 
              utilized. The refund amount will be calculated after deducting applicable charges and completed work value.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Contact Us
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              For refund requests or questions about this policy, please contact us:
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

