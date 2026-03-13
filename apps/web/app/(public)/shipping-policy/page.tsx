import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import LegalLayout from '../../../components/legal/LegalLayout';
import LegalSection from '../../../components/legal/LegalSection';

export default async function ShippingPolicyPage() {
    const headerList = await headers();
    const brand = headerList.get('x-brand') || 'magikpro';
    const theme = getTheme(brand);
    const isMagikPro = brand === 'magikpro';

    const companyName = isMagikPro ? 'MagikPro' : 'NutriNative';
    const companyEmail = 'nutrinativefoods@gmail.com';
    const supportPhone = '+91 74705 35757';

    return (
        <LegalLayout
            title="Shipping Policy"
            description={`Shipping and delivery information for ${companyName}`}
            icon="shipping"
            theme={theme}
            lastUpdated="October 12, 2025"
        >

            {/* Intro */}
            <LegalSection title="1. Overview" index={1}>
                <p className="text-gray-700 leading-relaxed">
                    At <span className="font-semibold">{companyName}</span>, we aim to deliver goodness fresh and fast to your doorstep.
                    Our shipping process is designed to ensure that your products reach you safely and in a timely manner.
                </p>
            </LegalSection>

            {/* Processing Time */}
            <LegalSection title="2. Order Processing Time" index={2}>
                <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <p className="text-gray-700 leading-relaxed">
                        <span className="text-lg mr-2">📦</span>
                        Orders are processed within <span className="font-semibold">1–2 business days</span> after confirmation.
                    </p>
                </div>
            </LegalSection>

            {/* Shipping Time */}
            <LegalSection title="3. Delivery Timeline" index={3}>
                <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <p className="text-gray-700 leading-relaxed">
                        <span className="text-lg mr-2">🚚</span>
                        Standard delivery usually takes <span className="font-semibold">4–7 working days</span> across India.
                    </p>
                </div>
            </LegalSection>

            {/* Tracking */}
            <LegalSection title="4. Order Tracking" index={4}>
                <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <p className="text-gray-700 leading-relaxed">
                        <span className="text-lg mr-2">🛡️</span>
                        Once your order is shipped, you will receive a <span className="font-semibold">tracking number via email</span>
                        so you can monitor the delivery status of your package.
                    </p>
                </div>
            </LegalSection>

            {/* Shipping Partners */}
            <LegalSection title="5. Shipping Partners" index={5}>
                <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <p className="text-gray-700 leading-relaxed">
                        <span className="text-lg mr-2">🌿</span>
                        We work with trusted courier services to ensure safe and reliable delivery of your orders.
                    </p>
                </div>
            </LegalSection>

            {/* Important Notice */}
            <LegalSection title="6. Important Information" index={6}>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-r-lg">
                    <p className="text-gray-700 leading-relaxed">
                        During high-demand periods such as festivals or sales events, shipping times may slightly vary.
                    </p>

                    <p className="text-gray-700 leading-relaxed mt-3">
                        If you experience any delays or have questions about your order, please feel free to contact us.
                    </p>
                </div>
            </LegalSection>

            {/* Contact */}
            <LegalSection title="7. Contact Information" index={7}>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div className="space-y-3 text-gray-700">
                        <p className="flex items-center">
                            <span className="w-20 font-medium">Email:</span>
                            <span className="text-blue-600">{companyEmail}</span>
                        </p>

                        <p className="flex items-center">
                            <span className="w-20 font-medium">Phone:</span>
                            <span>{supportPhone}</span>
                        </p>
                    </div>
                </div>
            </LegalSection>

            {/* Footer */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg text-center">
                <p className="text-sm text-gray-600">
                    By placing an order with <span className="font-semibold">{companyName}</span>,
                    you acknowledge that you have read and agree to this Shipping Policy.
                </p>

                <p className="text-xs text-gray-400 mt-2">
                    Policy Version: 1.0 | Last Updated: October 12, 2025
                </p>
            </div>

        </LegalLayout>
    );
}