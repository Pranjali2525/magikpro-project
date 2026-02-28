import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import LegalLayout from '../../../components/legal/LegalLayout';
import LegalSection from '../../../components/legal/LegalSection';

export default async function PrivacyPolicyPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  const isMagikPro = brand === 'magikpro';

  const companyName = isMagikPro ? 'MagikPro' : 'NutriNative Foods';
  const companyEmail = isMagikPro ? 'privacy@magikpro.com' : 'privacy@nutrinative.com';
  const companyAddress = isMagikPro 
    ? '123 Tech Park, Mumbai - 400001, India' 
    : '456 Wellness Street, Bangalore - 560001, India';

  return (
    <LegalLayout 
      title="Privacy Policy"
      description={`How ${companyName} collects, uses, and protects your personal information`}
      icon="privacy"
      theme={theme}
      lastUpdated="February 28, 2026"
    >
      <LegalSection title="1. Introduction" index={1}>
        <p className="text-gray-700 leading-relaxed">
          Welcome to {companyName}. We respect your privacy and are committed to protecting your personal data. 
          This privacy policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
          and make purchases from our store.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect" index={2}>
        <p className="text-gray-700 leading-relaxed mb-4">
          We may collect the following types of information:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li><span className="font-medium">Personal Information:</span> Name, email address, phone number, shipping address, and billing information.</li>
          <li><span className="font-medium">Payment Information:</span> Credit card details, UPI IDs, and other payment data (processed securely through Razorpay).</li>
          <li><span className="font-medium">Account Information:</span> Username, password, and purchase history.</li>
          <li><span className="font-medium">Technical Data:</span> IP address, browser type, device information, and cookies.</li>
          <li><span className="font-medium">Usage Data:</span> Pages visited, products viewed, and interactions with our site.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How We Use Your Information" index={3}>
        <p className="text-gray-700 leading-relaxed mb-4">
          We use your information for the following purposes:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>To process and fulfill your orders</li>
          <li>To communicate with you about your orders and account</li>
          <li>To send you marketing communications (with your consent)</li>
          <li>To improve our website and customer experience</li>
          <li>To detect and prevent fraud</li>
          <li>To comply with legal obligations</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Information Sharing" index={4}>
        <p className="text-gray-700 leading-relaxed mb-4">
          We do not sell your personal information. We may share your information with:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li><span className="font-medium">Payment Processors:</span> Razorpay for secure payment processing</li>
          <li><span className="font-medium">Shipping Partners:</span> To deliver your orders</li>
          <li><span className="font-medium">Service Providers:</span> IT support, customer service, and analytics</li>
          <li><span className="font-medium">Legal Authorities:</span> When required by law</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Data Security" index={5}>
        <p className="text-gray-700 leading-relaxed">
          We implement appropriate technical and organizational measures to protect your personal information. 
          All payment transactions are encrypted using SSL technology and processed through Razorpay's secure payment gateway. 
          However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="6. Your Rights" index={6}>
        <p className="text-gray-700 leading-relaxed mb-4">
          You have the right to:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion of your information</li>
          <li>Opt-out of marketing communications</li>
          <li>Withdraw consent at any time</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          To exercise these rights, please contact us at {companyEmail}
        </p>
      </LegalSection>

      <LegalSection title="7. Cookies" index={7}>
        <p className="text-gray-700 leading-relaxed">
          We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
          You can control cookies through your browser settings. Disabling cookies may affect certain features of our website.
        </p>
      </LegalSection>

      <LegalSection title="8. Children's Privacy" index={8}>
        <p className="text-gray-700 leading-relaxed">
          Our website is not intended for children under 18. We do not knowingly collect personal information from children. 
          If you are a parent or guardian and believe your child has provided us with information, please contact us.
        </p>
      </LegalSection>

      <LegalSection title="9. Changes to This Policy" index={9}>
        <p className="text-gray-700 leading-relaxed">
          We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy 
          on this page with an updated effective date. We encourage you to review this policy periodically.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact Us" index={10}>
        <p className="text-gray-700 leading-relaxed">
          If you have questions about this privacy policy, please contact us.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}