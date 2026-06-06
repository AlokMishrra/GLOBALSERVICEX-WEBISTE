import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Privacy Policy | Global ServiceX - Data Protection & Privacy",
  description: "Privacy Policy of Global ServiceX. Learn how we collect, use, and protect your personal information. We are committed to protecting your privacy and data security.",
  keywords: "privacy policy, data protection, privacy, personal information, data security, GDPR, privacy rights, information security, Global ServiceX privacy",
  openGraph: {
    title: "Privacy Policy | Global ServiceX",
    description: "Privacy Policy of Global ServiceX - How we collect, use, and protect your personal information.",
    url: "https://globalservicex.in/privacy-policy",
  },
  alternates: {
    canonical: "https://globalservicex.in/privacy-policy",
  },
}

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Introduction
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Global ServiceX ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains 
              how we collect, use, disclose, and safeguard your information when you visit our website or use our services. 
              By using our services, you agree to the collection and use of information in accordance with this policy.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Information We Collect
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              We collect information that you provide directly to us, including but not limited to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Name, email address, phone number, and contact information</li>
              <li>Business information and project requirements</li>
              <li>Payment and billing information</li>
              <li>Communication records and correspondence</li>
              <li>Website usage data and analytics</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              How We Use Your Information
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              We use the collected information to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send technical notices, updates, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, prevent, and address technical issues</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Data Security
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              We implement appropriate technical and organizational security measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over 
              the Internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Your Rights
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              You have the right to access, update, or delete your personal information. You may also opt-out of certain 
              communications from us. To exercise these rights, please contact us using the information provided below.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              Contact Us
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              If you have any questions about this Privacy Policy, please contact us at:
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

