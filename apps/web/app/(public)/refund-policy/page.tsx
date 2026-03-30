import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';

export default async function RefundPolicyPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  const isMagikPro = brand === 'magikpro';

  const companyName = isMagikPro ? 'MagikPro' : 'NutriNative Foods';

  const sections = [
    {
      id: 1,
      title: 'Returns Policy',
      content: (
        <div className="space-y-4 text-[15px]">
          <p className="text-gray-600 leading-relaxed">
            As our products are <span className="font-semibold text-gray-800">food items</span>, we unfortunately cannot accept returns once delivered.
          </p>
          <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
            <p className="text-sm font-semibold text-gray-700 mb-3">Returns are only accepted if:</p>
            <div className="space-y-2">
              {[
                { icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', label: 'The item was damaged during transit' },
                { icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4', label: 'The wrong item was delivered' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-gray-700">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
                    </svg>
                  </div>
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: 'Refunds',
      content: (
        <div className="flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-[15px]">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-700 leading-relaxed">
            If your request is eligible after inspection, refunds will be processed within <span className="font-semibold text-gray-900">7–10 business days</span>.
          </p>
        </div>
      ),
    },
    {
      id: 3,
      title: 'Evidence Required',
      content: (
        <div className="space-y-3 text-[15px]">
          <p className="text-gray-600 leading-relaxed">
            To process your request quickly, please send clear evidence of the issue.
          </p>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-3">
            <div className="flex gap-2">
              <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-gray-700">
                Please email us a photo of the damaged or incorrect product within <span className="font-semibold text-gray-800">48 hours of delivery</span>.
              </p>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:nutrinativefoods@gmail.com" className="text-indigo-600 hover:underline font-medium">nutrinativefoods@gmail.com</a>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: 'Support',
      content: (
        <div className="space-y-3 text-[15px]">
          <p className="text-gray-600 leading-relaxed">
            If you have any concerns regarding your order, please contact us directly and our team will help resolve the issue.
          </p>
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-medium">+91 74705 35757</span>
            </div>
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </div>
            <span className="text-xs font-semibold tracking-widest text-indigo-600 uppercase">Legal</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">Refund & Cancellation Policy</h1>
          <p className="text-gray-500 text-base max-w-xl">Our policy for returns, exchanges, and cancellations at {companyName}.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Last updated: February 28, 2026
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
        {/* Customer First banner */}
        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl mb-8 text-sm text-green-800">
          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p><span className="font-semibold">Customer First:</span> Your satisfaction is at the heart of {companyName}.</p>
        </div>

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

        <div className="mt-8 p-5 bg-white border border-gray-200 rounded-xl text-center shadow-sm">
          <p className="text-sm text-gray-600">
            By purchasing from <span className="font-semibold text-gray-800">{companyName}</span>, you acknowledge that you have read and agree to this Refund Policy.
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-8 pb-8">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
        </p>
      </div>
    </div>
  );
}