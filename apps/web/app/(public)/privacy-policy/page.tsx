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
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header Banner */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-10 md:py-14">
          <div className="flex items-center gap-3 mb-4">
            {/* Shield icon */}
            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-xs font-semibold tracking-widest text-indigo-600 uppercase">Legal</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-gray-500 text-base max-w-xl">
            How {companyName} collects, uses, and protects your personal information.
          </p>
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
        {/* Table of Contents */}
        <nav className="bg-white border border-gray-200 rounded-xl p-6 mb-10 shadow-sm">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">Table of Contents</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {[
              "Introduction",
              "Changes to This Policy",
              "How We Collect and Use Your Personal Information",
              "What Personal Information We Collect",
              "Information We Collect Directly from You",
              "Information We Collect about Your Usage",
              "Information We Obtain from Third Parties",
              "How We Use Your Personal Information",
              "Cookies",
              "How We Disclose Personal Information",
              "Third Party Websites and Links",
              "Children's Data",
              "Security and Retention",
              "Your Rights",
              "Complaints",
              "International Users",
              "Contact",
            ].map((item, i) => (
              <li key={i}>
                <a
                  href={`#section-${i + 1}`}
                  className="flex items-baseline gap-2 text-gray-600 hover:text-indigo-600 transition-colors group"
                >
                  <span className="text-gray-300 group-hover:text-indigo-300 font-mono text-xs w-5 flex-shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <div className="space-y-8">

          {/* Section wrapper component inline for clarity */}
          {[
            {
              id: 1,
              title: "Introduction",
              content: (
                <div className="space-y-3 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    This Privacy Policy describes how {companyName} (the "Site", "we", "us", or "our") collects, uses, and discloses your personal information when you visit, use our services, or make a purchase from the "Site" or otherwise communicate with us regarding the Site (collectively, the "Services"). For purposes of this Privacy Policy, "you" and "your" means you as the user of the Services, whether you are a customer, website visitor, or another individual whose information we have collected pursuant to this Privacy Policy.
                  </p>
                  <p>
                    Please read this Privacy Policy carefully. By using and accessing any of the Services, you agree to the collection, use, and disclosure of your information as described in this Privacy Policy. If you do not agree to this Privacy Policy, please do not use or access any of the Services.
                  </p>
                </div>
              ),
            },
            {
              id: 2,
              title: "Changes to This Policy",
              content: (
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  We may update this Privacy Policy from time to time, including to reflect changes to our practices or for other operational, legal, or regulatory reasons. We will post the revised Privacy Policy on the Site, update the "Last updated" date and take any other steps required by applicable law.
                </p>
              ),
            },
            {
              id: 3,
              title: "How We Collect and Use Your Personal Information",
              content: (
                <div className="space-y-3 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    To provide the Services, we collect personal information about you from a variety of sources, as set out below. The information that we collect and use varies depending on how you interact with us.
                  </p>
                  <p>
                    In addition to the specific uses set out below, we may use information we collect about you to communicate with you, provide or improve the Services, comply with any applicable legal obligations, enforce any applicable terms of service, and to protect or defend the Services, our rights, and the rights of our users or others.
                  </p>
                </div>
              ),
            },
            {
              id: 4,
              title: "What Personal Information We Collect",
              content: (
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  The types of personal information we obtain about you depends on how you interact with our Site and use our Services. When we use the term "personal information", we are referring to information that identifies, relates to, describes or can be associated with you. The following sections describe the categories and specific types of personal information we collect.
                </p>
              ),
            },
            {
              id: 5,
              title: "Information We Collect Directly from You",
              content: (
                <div className="space-y-4 text-[15px]">
                  <p className="text-gray-600 leading-relaxed">Information that you directly submit to us through our Services may include:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: "Contact details", desc: "Name, address, phone number, and email." },
                      { label: "Order information", desc: "Billing/shipping address, payment confirmation, email, and phone." },
                      { label: "Account information", desc: "Username, password, security questions, and account security details." },
                      { label: "Customer support", desc: "Information you choose to include in communications with us." },
                    ].map(({ label, desc }) => (
                      <div key={label} className="flex gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0 mt-2" />
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">{label}</p>
                          <p className="text-gray-500 text-sm mt-0.5">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Some features may require you to provide certain information. You may elect not to provide it, but doing so may prevent you from using those features.
                  </p>
                </div>
              ),
            },
            {
              id: 6,
              title: "Information We Collect about Your Usage",
              content: (
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  We may also automatically collect certain information about your interaction with the Services ("<strong className="text-gray-800">Usage Data</strong>"). To do this, we may use cookies, pixels and similar technologies ("<strong className="text-gray-800">Cookies</strong>"). Usage Data may include information about how you access and use our Site and your account, including device information, browser information, information about your network connection, your IP address and other information regarding your interaction with the Services.
                </p>
              ),
            },
            {
              id: 7,
              title: "Information We Obtain from Third Parties",
              content: (
                <div className="space-y-4 text-[15px]">
                  <p className="text-gray-600 leading-relaxed">We may obtain information about you from third parties, including from vendors and service providers who may collect information on our behalf, such as:</p>
                  <ul className="space-y-2 text-gray-600">
                    {[
                      "Companies who support our Site and Services, such as Shopify.",
                      "Our payment processors, who collect payment information (e.g., bank account, credit or debit card information, billing address) to process your payment in order to fulfill your orders and provide you with products or services you have requested, in order to perform our contract with you.",
                      "When you visit our Site, open or click on emails we send you, or interact with our Services or advertisements, we, or third parties we work with, may automatically collect certain information using online tracking technologies such as pixels, web beacons, software developer kits, third-party libraries, and cookies.",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Any information we obtain from third parties will be treated in accordance with this Privacy Policy. Also see the section below, Third Party Websites and Links.
                  </p>
                </div>
              ),
            },
            {
              id: 8,
              title: "How We Use Your Personal Information",
              content: (
                <div className="space-y-3 text-[15px]">
                  {[
                    {
                      label: "Providing Products and Services",
                      desc: "We use your personal information to provide you with the Services in order to perform our contract with you, including to process your payments, fulfill your orders, to send notifications to you related to your account, purchases, returns, exchanges or other transactions, to create, maintain and otherwise manage your account, to arrange for shipping, facilitate any returns and exchanges and other features and functionalities related to your account.",
                    },
                    {
                      label: "Marketing and Advertising",
                      desc: "We may use your personal information for marketing and promotional purposes, such as to send marketing, advertising and promotional communications by email, text message or postal mail, and to show you advertisements for products or services. This may include using your personal information to better tailor the Services and advertising on our Site and other websites.",
                    },
                    {
                      label: "Security and Fraud Prevention",
                      desc: "We use your personal information to detect, investigate or take action regarding possible fraudulent, illegal or malicious activity. If you choose to use the Services and register an account, you are responsible for keeping your account credentials safe. We highly recommend that you do not share your username, password, or other access details with anyone else. If you believe your account has been compromised, please contact us immediately.",
                    },
                    {
                      label: "Communicating with You and Service Improvement",
                      desc: "We use your personal information to provide you with customer support and improve our Services. This is in our legitimate interests in order to be responsive to you, to provide effective services to you, and to maintain our business relationship with you.",
                    },
                  ].map(({ label, desc }) => (
                    <div key={label} className="p-4 rounded-lg border border-gray-100 bg-gray-50">
                      <p className="font-semibold text-gray-800 text-sm mb-1">{label}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              ),
            },
            {
              id: 9,
              title: "Cookies",
              content: (
                <div className="space-y-3 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    Like many websites, we use Cookies on our Site. For specific information about the Cookies that we use related to powering our store with Shopify, see{' '}
                    <a href="https://www.shopify.com/legal/cookies" className="text-indigo-600 hover:underline">
                      https://www.shopify.com/legal/cookies
                    </a>. We use Cookies to power and improve our Site and our Services (including to remember your actions and preferences), to run analytics and better understand user interaction with the Services. We may also permit third parties and service providers to use Cookies on our Site to better tailor the services, products and advertising on our Site and other websites.
                  </p>
                  <p>
                    Most browsers automatically accept Cookies by default, but you can choose to set your browser to remove or reject Cookies through your browser controls. Please keep in mind that removing or blocking Cookies can negatively impact your user experience and may cause some of the Services, including certain features and general functionality, to work incorrectly or no longer be available. Additionally, blocking Cookies may not completely prevent how we share information with third parties such as our advertising partners.
                  </p>
                </div>
              ),
            },
            {
              id: 10,
              title: "How We Disclose Personal Information",
              content: (
                <div className="space-y-5 text-[15px]">
                  <p className="text-gray-600 leading-relaxed">
                    In certain circumstances, we may disclose your personal information to third parties for contract fulfillment purposes, legitimate purposes and other reasons subject to this Privacy Policy. Such circumstances may include:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    {[
                      "With vendors or other third parties who perform services on our behalf (e.g., IT management, payment processing, data analytics, customer support, cloud storage, fulfillment and shipping).",
                      "With business and marketing partners to provide services and advertise to you. Our business and marketing partners will use your information in accordance with their own privacy notices.",
                      "When you direct, request us or otherwise consent to our disclosure of certain information to third parties, such as to ship you products or through your use of social media widgets or login integrations, with your consent.",
                      "With our affiliates or otherwise within our corporate group, in our legitimate interests to run a successful business.",
                      "In connection with a business transaction such as a merger or bankruptcy, to comply with any applicable legal obligations (including to respond to subpoenas, search warrants and similar requests), to enforce any applicable terms of service, and to protect or defend the Services, our rights, and the rights of our users or others.",
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-gray-600 leading-relaxed">
                    We disclose the following categories of personal information and sensitive personal information about users for the purposes set out above:
                  </p>

                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left px-5 py-3.5 font-semibold text-gray-700 border-r border-gray-200 w-1/2">Category</th>
                          <th className="text-left px-5 py-3.5 font-semibold text-gray-700 w-1/2">Categories of Recipients</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-600">
                        <tr>
                          <td className="px-5 py-5 border-r border-gray-200 align-top">
                            <ul className="space-y-2">
                              {[
                                "Identifiers such as basic contact details and certain order and account information",
                                "Commercial information such as order information, shopping information and customer support information",
                                "Internet or other similar network activity, such as Usage Data",
                                "Geolocation data such as locations determined by an IP address or other technical measures",
                              ].map((item, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="px-5 py-5 align-top">
                            <ul className="space-y-2">
                              {[
                                "Vendors and third parties who perform services on our behalf (such as Internet service providers, payment processors, fulfillment partners, customer support partners and data analytics providers)",
                                "Business and marketing partners",
                                "Affiliates",
                              ].map((item, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    We do not use or disclose sensitive personal information without your consent or for the purposes of inferring characteristics about you.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    We have "sold" and "shared" (as those terms are defined in applicable law) personal information over the preceding 12 months for the purpose of engaging in advertising and marketing activities, as follows.
                  </p>

                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left px-5 py-3.5 font-semibold text-gray-700 border-r border-gray-200 w-1/2">Category of Personal Information</th>
                          <th className="text-left px-5 py-3.5 font-semibold text-gray-700 w-1/2">Categories of Recipients</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-600 divide-y divide-gray-100">
                        {[
                          ["Identifiers such as name, e-mail address and phone number", "Business and marketing partners"],
                          ["Commercial information such as records of products or services purchased", "Business and marketing partners"],
                          ["Usage Data", "Business and marketing partners"],
                        ].map(([cat, rec], i) => (
                          <tr key={i}>
                            <td className="px-5 py-3.5 border-r border-gray-200">{cat}</td>
                            <td className="px-5 py-3.5">{rec}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ),
            },
            {
              id: 11,
              title: "Third Party Websites and Links",
              content: (
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  Our Site may provide links to websites or other online platforms operated by third parties. If you follow links to sites not affiliated or controlled by us, you should review their privacy and security policies and other terms and conditions. We do not guarantee and are not responsible for the privacy or security of such sites, including the accuracy, completeness, or reliability of information found on these sites. Information you provide on public or semi-public venues, including information you share on third-party social networking platforms may also be viewable by other users of the Services and/or users of those third-party platforms without limitation as to its use by us or by a third party. Our inclusion of such links does not, by itself, imply any endorsement of the content on such platforms or of their owners or operators, except as disclosed on the Services.
                </p>
              ),
            },
            {
              id: 12,
              title: "Children's Data",
              content: (
                <div className="space-y-3 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    The Services are not intended to be used by children, and we do not knowingly collect any personal information about children. If you are the parent or guardian of a child who has provided us with their personal information, you may contact us using the contact details set out below to request that it be deleted.
                  </p>
                  <p>
                    As of the Effective Date of this Privacy Policy, we do not have actual knowledge that we "share" or "sell" (as those terms are defined in applicable law) personal information of individuals under 16 years of age.
                  </p>
                </div>
              ),
            },
            {
              id: 13,
              title: "Security and Retention of Your Information",
              content: (
                <div className="space-y-3 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    Please be aware that no security measures are perfect or impenetrable, and we cannot guarantee "perfect security." In addition, any information you send to us may not be secure while in transit. We recommend that you do not use insecure channels to communicate sensitive or confidential information to us.
                  </p>
                  <p>
                    How long we retain your personal information depends on different factors, such as whether we need the information to maintain your account, to provide the Services, comply with legal obligations, resolve disputes or enforce other applicable contracts and policies.
                  </p>
                </div>
              ),
            },
            {
              id: 14,
              title: "Your Rights",
              content: (
                <div className="space-y-5 text-[15px]">
                  <p className="text-gray-600 leading-relaxed">
                    Depending on where you live, you may have some or all of the rights listed below in relation to your personal information. However, these rights are not absolute, may apply only in certain circumstances and, in certain cases, we may decline your request as permitted by law.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: "Right to Access / Know", desc: "Request access to personal information we hold about you, including details on how we use and share it." },
                      { label: "Right to Delete", desc: "Request that we delete personal information we maintain about you." },
                      { label: "Right to Correct", desc: "Request that we correct inaccurate personal information we maintain about you." },
                      { label: "Right of Portability", desc: "Receive a copy of your personal information and request we transfer it to a third party, in certain circumstances." },
                      { label: "Restriction of Processing", desc: "Ask us to stop or restrict our processing of personal information." },
                      { label: "Withdrawal of Consent", desc: "Where we rely on consent, you may have the right to withdraw it at any time." },
                      { label: "Appeal", desc: "Appeal our decision if we decline to process your request by replying directly to our denial." },
                      { label: "Communication Preferences", desc: "Opt out of promotional emails at any time using the unsubscribe option in our emails." },
                    ].map(({ label, desc }) => (
                      <div key={label} className="p-4 rounded-lg border border-gray-100 bg-gray-50">
                        <p className="font-semibold text-gray-800 text-sm mb-1">{label}</p>
                        <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    You may exercise any of these rights where indicated on our Site or by contacting us using the contact details provided below. We will not discriminate against you for exercising any of these rights. We may need to verify your identity before providing a substantive response. You may also designate an authorized agent to make requests on your behalf.
                  </p>
                </div>
              ),
            },
            {
              id: 15,
              title: "Complaints",
              content: (
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  If you have complaints about how we process your personal information, please contact us using the contact details provided below. If you are not satisfied with our response to your complaint, depending on where you live you may have the right to appeal our decision by contacting us using the contact details set out below, or lodge your complaint with your local data protection authority.
                </p>
              ),
            },
            {
              id: 16,
              title: "International Users",
              content: (
                <div className="space-y-3 text-gray-600 leading-relaxed text-[15px]">
                  <p>
                    Please note that we may transfer, store and process your personal information outside the country you live in. Your personal information is also processed by staff and third party service providers and partners in these countries.
                  </p>
                  <p>
                    If we transfer your personal information out of Europe, we will rely on recognized transfer mechanisms like the European Commission&apos;s Standard Contractual Clauses, or any equivalent contracts issued by the relevant competent authority of the UK, as relevant, unless the data transfer is to a country that has been determined to provide an adequate level of protection.
                  </p>
                </div>
              ),
            },
            {
              id: 17,
              title: "Contact",
              content: (
                <div className="text-[15px]">
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Should you have any questions about our privacy practices or this Privacy Policy, or if you would like to exercise any of the rights available to you, please reach out to us:
                  </p>
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <a href="mailto:nutrinativefoods@gmail.com" className="text-indigo-600 hover:underline font-medium">
                        nutrinativefoods@gmail.com
                      </a>
                    </div>
                    <div className="flex items-start gap-3 text-gray-700">
                      <svg className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Datta Nagar Isbavi, G. No 4676/94, Pandharpur, MH, 413304, IN</span>
                    </div>
                  </div>
                </div>
              ),
            },
          ].map(({ id, title, content }) => (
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
        <p className="text-center text-xs text-gray-400 mt-12 pb-8">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
        </p>
      </div>
    </div>
  );
}