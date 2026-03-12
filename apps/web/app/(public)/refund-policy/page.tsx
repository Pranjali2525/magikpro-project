import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import LegalLayout from '../../../components/legal/LegalLayout';
import LegalSection from '../../../components/legal/LegalSection';
import Link from 'next/link';

export default async function RefundPolicyPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  const isMagikPro = brand === 'magikpro';

  const companyName = isMagikPro ? 'MagikPro' : 'NutriNative Foods';

  return (
    <LegalLayout
      title="Refund and Cancellation Policy"
      description={`Our policy for returns, exchanges, and cancellations at ${companyName}`}
      icon="refund"
      theme={theme}
      lastUpdated="February 28, 2026"
    >
      <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-8 rounded-r-lg">
        <p className="text-green-800 text-sm">
          <span className="font-bold">Customer First:</span> Your satisfaction is at the heart of NutriNative.
        </p>
      </div>

      <LegalSection title="1. Returns Policy" index={1}>
        <p className="text-gray-700 leading-relaxed mb-4">
          As our products are <span className="font-semibold">food items</span>, we unfortunately cannot accept returns once delivered.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-gray-700 font-medium mb-2">Returns are only accepted if:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>The item was <span className="font-semibold">damaged during transit</span></li>
            <li>The <span className="font-semibold">wrong item was delivered</span></li>
          </ul>
        </div>
      </LegalSection>

      <LegalSection title="2. Refunds" index={2}>
        <p className="text-gray-700 leading-relaxed">
          If your request is eligible after inspection, refunds will be processed within
          <span className="font-semibold"> 7–10 business days</span>.
        </p>
      </LegalSection>

      <LegalSection title="3. Evidence Required" index={3}>
        <p className="text-gray-700 leading-relaxed mb-4">
          To process your request quickly, please send clear evidence of the issue.
        </p>

        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <p className="text-gray-700">
            Please email us a photo of the damaged or incorrect product within
            <span className="font-semibold"> 48 hours of delivery</span>.
          </p>

          <p className="mt-2 text-gray-700">
            📧 Email: <span className="font-semibold">nutrinativefoods@gmail.com</span>
          </p>
        </div>
      </LegalSection>

      <LegalSection title="4. Support" index={4}>
        <p className="text-gray-700 leading-relaxed mb-4">
          If you have any concerns regarding your order, please contact us directly and our team will help resolve the issue.
        </p>

        <div className="bg-gray-50 p-5 rounded-lg border">
          <p className="text-gray-700">
            📞 Phone: <span className="font-semibold">+91 74705 35757</span>
          </p>
        </div>
      </LegalSection>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">
          By purchasing from NutriNative, you acknowledge that you have read and agree to this Refund Policy.
        </p>
      </div>
    </LegalLayout>
  );
}