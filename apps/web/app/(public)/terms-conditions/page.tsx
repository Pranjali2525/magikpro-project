import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import LegalLayout from '../../../components/legal/LegalLayout';
import LegalSection from '../../../components/legal/LegalSection';
import Link from 'next/link';

export default async function TermsConditionsPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  const isMagikPro = brand === 'magikpro';

  const companyName = isMagikPro ? 'MagikPro' : 'NutriNative Foods';
  const companyEmail = isMagikPro ? 'support@magikpro.com' : 'support@nutrinative.com';
  const website = isMagikPro ? 'magikpro.com' : 'nutrinative.com';

  return (
    <LegalLayout 
      title="Terms and Conditions"
      description={`Please read these terms carefully before using ${companyName}`}
      icon="terms"
      theme={theme}
      lastUpdated="February 28, 2026"
    >
      <LegalSection title="1. Acceptance of Terms" index={1}>
        <p className="text-gray-700 leading-relaxed">
          By accessing and using {website} (the "Website"), you accept and agree to be bound by these Terms and Conditions. 
          If you do not agree to these terms, please do not use our Website.
        </p>
      </LegalSection>

      <LegalSection title="2. Eligibility" index={2}>
        <p className="text-gray-700 leading-relaxed">
          By using our Website, you represent and warrant that:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-4">
          <li>You are at least 18 years of age</li>
          <li>You have the legal capacity to enter into a binding agreement</li>
          <li>All information you provide is accurate and complete</li>
          <li>You will use the Website in accordance with these terms</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Account Registration" index={3}>
        <p className="text-gray-700 leading-relaxed mb-4">
          To access certain features, you may need to create an account. You are responsible for:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Maintaining the confidentiality of your account credentials</li>
          <li>All activities that occur under your account</li>
          <li>Notifying us immediately of any unauthorized use</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          We reserve the right to suspend or terminate accounts for violations of these terms.
        </p>
      </LegalSection>

      <LegalSection title="4. Products and Pricing" index={4}>
        <p className="text-gray-700 leading-relaxed mb-4">
          We strive to display accurate product information and pricing. However:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Prices are subject to change without notice</li>
          <li>We reserve the right to modify or discontinue products</li>
          <li>In case of pricing errors, we may cancel affected orders</li>
          <li>All prices are in Indian Rupees (INR) and include applicable taxes</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Orders and Payments" index={5}>
        <p className="text-gray-700 leading-relaxed mb-4">
          When you place an order:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Your order constitutes an offer to purchase</li>
          <li>We may accept or decline orders at our discretion</li>
          <li>Payment is processed securely through Razorpay</li>
          <li>Order confirmation does not guarantee product availability</li>
          <li>We reserve the right to cancel orders due to stock unavailability</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Shipping and Delivery" index={6}>
        <p className="text-gray-700 leading-relaxed mb-4">
          Shipping terms include:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Delivery times are estimates and not guaranteed</li>
          <li>Shipping costs are calculated at checkout</li>
          <li>Risk of loss passes to you upon delivery</li>
          <li>We are not responsible for customs delays or duties</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Returns and Refunds" index={7}>
        <p className="text-gray-700 leading-relaxed">
          Please refer to our separate <Link href="/refund-policy" className="text-blue-600 hover:underline">Refund Policy</Link> for detailed information about returns, exchanges, and refunds.
        </p>
      </LegalSection>

      <LegalSection title="8. Intellectual Property" index={8}>
        <p className="text-gray-700 leading-relaxed mb-4">
          All content on this Website, including:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Text, graphics, logos, and images</li>
          <li>Product descriptions and specifications</li>
          <li>Software and code</li>
          <li>Brand names and trademarks</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          is the property of {companyName} and protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our written consent.
        </p>
      </LegalSection>

      <LegalSection title="9. User Conduct" index={9}>
        <p className="text-gray-700 leading-relaxed mb-4">
          You agree not to:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Use the Website for any illegal purpose</li>
          <li>Attempt to gain unauthorized access</li>
          <li>Interfere with the Website's operation</li>
          <li>Post false or misleading information</li>
          <li>Violate any applicable laws or regulations</li>
        </ul>
      </LegalSection>

      <LegalSection title="10. Limitation of Liability" index={10}>
        <p className="text-gray-700 leading-relaxed">
          To the maximum extent permitted by law, {companyName} shall not be liable for any indirect, incidental, special, 
          consequential, or punitive damages arising from your use of the Website or products purchased.
        </p>
      </LegalSection>

      <LegalSection title="11. Indemnification" index={11}>
        <p className="text-gray-700 leading-relaxed">
          You agree to indemnify and hold {companyName} harmless from any claims, damages, or expenses arising from your 
          violation of these terms or your use of the Website.
        </p>
      </LegalSection>

      <LegalSection title="12. Governing Law" index={12}>
        <p className="text-gray-700 leading-relaxed">
          These terms shall be governed by the laws of India. Any disputes arising under these terms shall be subject to the 
          exclusive jurisdiction of the courts in Mumbai, India.
        </p>
      </LegalSection>

      <LegalSection title="13. Changes to Terms" index={13}>
        <p className="text-gray-700 leading-relaxed">
          We may modify these terms at any time. Continued use of the Website after changes constitutes acceptance of the modified terms.
        </p>
      </LegalSection>

      <LegalSection title="14. Contact Information" index={14}>
        <p className="text-gray-700 leading-relaxed">
          For questions about these Terms and Conditions, please contact us.
        </p>
       
      </LegalSection>
    </LegalLayout>
  );
}