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
      title="Terms of Service"
      description={`Please read these terms before using ${companyName}`}
      icon="terms"
      theme={theme}
      lastUpdated="February 28, 2026"
    >
      <LegalSection title="Terms of Service" index={1}>
        <p className="text-gray-700 leading-relaxed mb-6">
          By using {companyName}'s website and placing an order, you agree to the following terms:
        </p>

        <ul className="list-disc pl-6 space-y-4 text-gray-700">
          <li>
            🛒 All product descriptions and pricing are subject to change without notice.
          </li>

          <li>
            🚚 We are not liable for shipping delays caused by courier partners or unforeseen circumstances.
          </li>

          <li>
            💳 Payments must be completed before dispatch of goods.
          </li>

          <li>
            📦 {companyName} reserves the right to refuse service or cancel orders at our sole discretion.
          </li>
        </ul>

        <p className="text-gray-700 leading-relaxed mt-6">
          For any clarifications, reach out to us at:
        </p>

        <p className="text-gray-700 mt-2">
          📞 +91 74705 35757 <br />
          📧 nutrinativefoods@gmail.com
        </p>
      </LegalSection>
    </LegalLayout>
  );
}