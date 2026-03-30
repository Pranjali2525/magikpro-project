import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';

export default async function ShippingPolicyPage() {
    const headerList = await headers();
    const brand = headerList.get('x-brand') || 'magikpro';
    const theme = getTheme(brand);
    const isMagikPro = brand === 'magikpro';

    const companyName = isMagikPro ? 'MagikPro' : 'NutriNative Foods';
    const companyEmail = isMagikPro ? 'support@magikpro.com' : 'support@nutrinative.com';
    const supportPhone = '+91 74705 35757';

    const sections = [
        {
            id: 1,
            title: 'Overview',
            content: (
                <p className="text-gray-600 leading-relaxed text-[15px]">
                    At <span className="font-semibold text-gray-800">{companyName}</span>, we aim to deliver goodness fresh and fast to your doorstep.
                    Our shipping process is designed to ensure that your products reach you safely and in a timely manner.
                </p>
            ),
        },
        {
            id: 2,
            title: 'Order Processing Time',
            content: (
                <div className="flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-[15px]">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
                        </svg>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                        Orders are processed within <span className="font-semibold text-gray-900">1–2 business days</span> after confirmation.
                    </p>
                </div>
            ),
        },
        {
            id: 3,
            title: 'Delivery Timeline',
            content: (
                <div className="flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-[15px]">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                        </svg>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                        Standard delivery usually takes <span className="font-semibold text-gray-900">4–7 working days</span> across India.
                    </p>
                </div>
            ),
        },
        {
            id: 4,
            title: 'Order Tracking',
            content: (
                <div className="flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-[15px]">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                        Once your order is shipped, you will receive a <span className="font-semibold text-gray-900">tracking number via email</span> so you can monitor the delivery status of your package.
                    </p>
                </div>
            ),
        },
        {
            id: 5,
            title: 'Shipping Partners',
            content: (
                <div className="flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-[15px]">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                        We work with <span className="font-semibold text-gray-900">trusted courier services</span> to ensure safe and reliable delivery of your orders.
                    </p>
                </div>
            ),
        },
        {
            id: 6,
            title: 'Important Information',
            content: (
                <div className="space-y-3 text-[15px]">
                    <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                        <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <p className="text-gray-700 leading-relaxed">
                            During high-demand periods such as <span className="font-semibold text-gray-800">festivals or sales events</span>, shipping times may slightly vary.
                        </p>
                    </div>
                    <p className="text-gray-600 leading-relaxed px-1">
                        If you experience any delays or have questions about your order, please feel free to contact us.
                    </p>
                </div>
            ),
        },
        {
            id: 7,
            title: 'Contact Information',
            content: (
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-3 text-[15px]">
                    <div className="flex items-center gap-3 text-gray-700">
                        <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a href={`mailto:${companyEmail}`} className="text-indigo-600 hover:underline font-medium">{companyEmail}</a>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                        <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="font-medium">{supportPhone}</span>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-4xl mx-auto px-6 py-10 md:py-14">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                            </svg>
                        </div>
                        <span className="text-xs font-semibold tracking-widest text-indigo-600 uppercase">Legal</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">Shipping Policy</h1>
                    <p className="text-gray-500 text-base max-w-xl">Shipping and delivery information for {companyName}.</p>
                    <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Last updated: October 12, 2025
                        </span>
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            {companyName}
                        </span>
                    </div>
                </div>
            </div>

            {/* Body */}
            <div className="max-w-4xl mx-auto px-6 py-10">
                <div className="space-y-6">
                    {sections.map(({ id, title, content }) => (
                        <section key={id} id={`section-${id}`} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                            <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-100">
                                <span className="text-xs font-mono font-bold text-indigo-400">{String(id).padStart(2, '0')}</span>
                                <h2 className="text-base font-semibold text-gray-900">{title}</h2>
                            </div>
                            <div className="px-6 py-5">{content}</div>
                        </section>
                    ))}
                </div>

                {/* Footer note */}
                <div className="mt-8 p-5 bg-white border border-gray-200 rounded-xl text-center shadow-sm">
                    <p className="text-sm text-gray-600">
                        By placing an order with <span className="font-semibold text-gray-800">{companyName}</span>, you acknowledge that you have read and agree to this Shipping Policy.
                    </p>
                    <p className="text-xs text-gray-400 mt-1.5">Policy Version: 1.0 · Last Updated: October 12, 2025</p>
                </div>

                <p className="text-center text-xs text-gray-400 mt-8 pb-8">
                    © {new Date().getFullYear()} {companyName}. All rights reserved.
                </p>
            </div>
        </div>
    );
}