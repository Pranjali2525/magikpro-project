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
  const companyEmail = isMagikPro ? 'support@magikpro.com' : 'support@nutrinative.com';
  const supportPhone = isMagikPro ? '+91 98765 43210' : '+91 98765 43211';
  const returnAddress = isMagikPro 
    ? 'MagikPro Returns, 123 Tech Park, Mumbai - 400001' 
    : 'NutriNative Returns, 456 Wellness Street, Bangalore - 560001';

  return (
    <LegalLayout 
      title="Refund and Cancellation Policy"
      description={`Our policy for returns, exchanges, and cancellations at ${companyName}`}
      icon="refund"
      theme={theme}
      lastUpdated="February 28, 2026"
    >
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded-r-lg">
        <p className="text-blue-800 text-sm">
          <span className="font-bold">Summary:</span> We accept returns within 7 days of delivery for eligible products. 
          Full refunds are processed within 5-7 business days after inspection.
        </p>
      </div>

      <LegalSection title="1. Our 7-Day Return Policy" index={1}>
        <p className="text-gray-700 leading-relaxed mb-4">
          At {companyName}, customer satisfaction is our priority. If you are not completely satisfied with your purchase, 
          we offer a <span className="font-semibold">7-day return policy</span> from the date of delivery.
        </p>
        <div className="bg-gray-50 p-4 rounded-lg mt-4">
          <p className="text-gray-700 font-medium">Key Points:</p>
          <ul className="list-disc pl-6 space-y-1 text-gray-700 mt-2">
            <li>Return window: <span className="font-semibold">7 days</span> from delivery date</li>
            <li>Products must be <span className="font-semibold">unused and in original packaging</span></li>
            <li>Return shipping cost: <span className="font-semibold">₹40</span> (deducted from refund)</li>
            <li>Free returns for defective/damaged products</li>
          </ul>
        </div>
      </LegalSection>

      <LegalSection title="2. Eligibility Criteria" index={2}>
        <p className="text-gray-700 leading-relaxed mb-4">
          To be eligible for a return, your item must meet the following conditions:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-700 mb-2 flex items-center">
              <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs mr-2">✓</span>
              Eligible for Return
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
              <li>Unused products</li>
              <li>Original packaging intact</li>
              <li>Damaged/defective items</li>
              <li>Wrong item shipped</li>
              <li>Expired products</li>
            </ul>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-semibold text-red-700 mb-2 flex items-center">
              <span className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs mr-2">✕</span>
              Not Eligible for Return
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
              <li>Used or opened products</li>
              <li>Products without original packaging</li>
              <li>Gift cards</li>
              <li>Sale items (final sale)</li>
              <li>Perishable goods</li>
              <li>Customized products</li>
            </ul>
          </div>
        </div>
      </LegalSection>

      <LegalSection title="3. Return Process" index={3}>
        <p className="text-gray-700 leading-relaxed mb-4">
          Follow these simple steps to initiate a return:
        </p>
        
        <div className="space-y-4 mt-6">
          {/* Step 1 */}
          <div className="flex items-start space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`}>
              1
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Log in to Your Account</h4>
              <p className="text-gray-600 text-sm">Go to "My Orders" section and find the order you want to return.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`}>
              2
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Select Items to Return</h4>
              <p className="text-gray-600 text-sm">Choose the products you wish to return and select a reason.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`}>
              3
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Print Return Label</h4>
              <p className="text-gray-600 text-sm">Download and print the prepaid return shipping label.</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-start space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`}>
              4
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Pack and Ship</h4>
              <p className="text-gray-600 text-sm">Pack the items securely and drop off at the nearest courier center.</p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="flex items-start space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`}>
              5
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Track Your Return</h4>
              <p className="text-gray-600 text-sm">We'll notify you once we receive and inspect your return.</p>
            </div>
          </div>
        </div>
      </LegalSection>

      <LegalSection title="4. Refund Processing" index={4}>
        <p className="text-gray-700 leading-relaxed mb-4">
          Once we receive and inspect your returned item, we will process your refund:
        </p>

        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Payment Method</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Refund Time</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Credit/Debit Card</td>
                <td className="px-4 py-3 text-sm text-gray-700">5-7 business days</td>
                <td className="px-4 py-3 text-sm text-gray-500">Depends on bank processing</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">UPI</td>
                <td className="px-4 py-3 text-sm text-gray-700">3-5 business days</td>
                <td className="px-4 py-3 text-sm text-gray-500">Credited to same UPI ID</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Net Banking</td>
                <td className="px-4 py-3 text-sm text-gray-700">5-7 business days</td>
                <td className="px-4 py-3 text-sm text-gray-500">Credited to source account</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Cash on Delivery</td>
                <td className="px-4 py-3 text-sm text-gray-700">Bank transfer (7-10 days)</td>
                <td className="px-4 py-3 text-sm text-gray-500">Bank details required</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Wallet</td>
                <td className="px-4 py-3 text-sm text-gray-700">24-48 hours</td>
                <td className="px-4 py-3 text-sm text-gray-500">Instant credit to wallet</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg mt-4">
          <p className="text-yellow-800 text-sm">
            <span className="font-bold">Note:</span> Refunds are processed to the original payment method. 
            In case of any issues, our support team will contact you within 2 business days.
          </p>
        </div>
      </LegalSection>

      <LegalSection title="5. Cancellation Policy" index={5}>
        <p className="text-gray-700 leading-relaxed mb-4">
          You can cancel your order under the following conditions:
        </p>

        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">✅ Before Shipping</h4>
            <p className="text-gray-600 text-sm">
              Orders can be cancelled free of charge before they are shipped. 
              Full refund will be processed within 3-5 business days.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">🚚 After Shipping</h4>
            <p className="text-gray-600 text-sm">
              Once shipped, you can refuse delivery or initiate a return after receiving the order. 
              Standard return policy applies.
            </p>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">⏰ How to Cancel</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-600">
              <li>Go to "My Orders" in your account</li>
              <li>Click on the order you wish to cancel</li>
              <li>Select "Cancel Order" if the option is available</li>
              <li>Confirm cancellation</li>
            </ul>
          </div>
        </div>
      </LegalSection>

      <LegalSection title="6. Exchange Policy" index={6}>
        <p className="text-gray-700 leading-relaxed mb-4">
          We offer exchanges for defective or damaged products:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Exchange requests must be made within <span className="font-semibold">48 hours</span> of delivery</li>
          <li>Clear photos of the damage/defect must be provided</li>
          <li>Exchange shipping is free for damaged/defective items</li>
          <li>Replacement will be shipped within 3-5 business days after approval</li>
          <li>If replacement is not available, full refund will be issued</li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Non-Returnable Items" index={7}>
        <p className="text-gray-700 leading-relaxed mb-4">
          The following items cannot be returned or exchanged:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
          {[
            'Opened food products',
            'Personal care items',
            'Customized products',
            'Gift cards',
            'Sale items (final sale)',
            'Free samples',
            'Perishable goods',
            'Downloadable software',
            'Subscription boxes'
          ].map((item, index) => (
            <div key={index} className="bg-gray-50 px-3 py-2 rounded-lg text-sm text-gray-600 text-center">
              {item}
            </div>
          ))}
        </div>
      </LegalSection>

      <LegalSection title="8. Refund Exceptions" index={8}>
        <p className="text-gray-700 leading-relaxed mb-4">
          Refunds may be reduced or denied in the following cases:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Products returned in used condition</li>
          <li>Missing parts or accessories</li>
          <li>Damaged packaging (for collectible items)</li>
          <li>Returns initiated after 7 days</li>
          <li>Unauthorized returns (without RMA number)</li>
        </ul>
      </LegalSection>

      <LegalSection title="9. Shipping Costs for Returns" index={9}>
        <p className="text-gray-700 leading-relaxed mb-4">
          Return shipping costs are handled as follows:
        </p>
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Reason for Return</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Shipping Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Defective/Damaged Product</td>
                <td className="px-4 py-3 text-sm text-green-600 font-medium">Free (prepaid label)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Wrong Item Shipped</td>
                <td className="px-4 py-3 text-sm text-green-600 font-medium">Free (prepaid label)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Change of Mind</td>
                <td className="px-4 py-3 text-sm text-gray-900">₹40 (deducted from refund)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-700">Size/Color Issue</td>
                <td className="px-4 py-3 text-sm text-gray-900">₹40 (deducted from refund)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection title="10. How to Initiate a Return" index={10}>
        <p className="text-gray-700 leading-relaxed mb-4">
          You can initiate a return through any of these methods:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-gray-50 p-4 rounded-lg text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🛒</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Online</h4>
            <p className="text-xs text-gray-500">Through "My Orders" section</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📧</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
            {/* <p className="text-xs text-gray-500">{companyEmail}</p> */}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">📞</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
            {/* <p className="text-xs text-gray-500">{supportPhone}</p> */}
          </div>
        </div>
      </LegalSection>

      <LegalSection title="11. Contact Us" index={11}>
        <p className="text-gray-700 leading-relaxed mb-4">
          For any questions regarding returns or refunds, please contact our support team:
        </p>
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="space-y-3">
            {/* <p className="flex items-center text-gray-700">
              <span className="w-20 font-medium">Email:</span>
              <span className="text-blue-600">{companyEmail}</span>
            </p>
            <p className="flex items-center text-gray-700">
              <span className="w-20 font-medium">Phone:</span>
              <span>{supportPhone}</span>
            </p> */}
            <p className="flex items-center text-gray-700">
              <span className="w-20 font-medium">Hours:</span>
              <span>Monday - Saturday, 10:00 AM - 7:00 PM</span>
            </p>
            {/* <p className="flex items-center text-gray-700">
              <span className="w-20 font-medium">Returns Address:</span>
              <span className="flex-1">{returnAddress}</span>
            </p> */}
          </div>
        </div>
      </LegalSection>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg text-center">
        <p className="text-sm text-gray-600">
          By making a purchase from {companyName}, you acknowledge that you have read and agree to this Refund and Cancellation Policy.
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Policy Version: 1.0 | Last Updated: February 28, 2026
        </p>
      </div>
    </LegalLayout>
  );
}