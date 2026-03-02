import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import FAQClient from './FAQClient';
import { FAQ } from '../../../types/faqs';

// Static FAQ data (can be moved to API/database later)
const getFAQs = (brand: string) => {
  const isMagikPro = brand === 'magikpro';
  
  return {
    faqs: [
      {
        id: '1',
        question: 'How do I place an order?',
        answer: 'To place an order, simply browse our products, add items to your cart, and proceed to checkout. You will need to provide your shipping address and payment information. Once your order is confirmed, you will receive an email confirmation.',
        category: 'orders',
        order: 1,
        active: true
      },
      {
        id: '2',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit/debit cards, UPI, NetBanking, and Cash on Delivery (COD). All online payments are processed securely through Razorpay.',
        category: 'payment',
        order: 2,
        active: true
      },
      {
        id: '3',
        question: 'How long does shipping take?',
        answer: isMagikPro
          ? 'Shipping typically takes 3-5 business days within India. International shipping may take 7-14 business days.'
          : 'We ship within 24-48 hours of order confirmation. Delivery usually takes 3-5 business days across India.',
        category: 'shipping',
        order: 3,
        active: true
      },
      {
        id: '4',
        question: 'What is your return policy?',
        answer: 'We offer a 7-day return policy on most items. Products must be unused and in original packaging. To initiate a return, please visit your orders page or contact our support team.',
        category: 'returns',
        order: 4,
        active: true
      },
      {
        id: '5',
        question: 'How can I track my order?',
        answer: 'You can track your order by visiting the "Track Order" page and entering your order number. You will also receive email updates when your order status changes.',
        category: 'orders',
        order: 5,
        active: true
      },
      {
        id: '6',
        question: 'Do you offer international shipping?',
        answer: isMagikPro
          ? 'Yes, we ship to select countries internationally. Shipping charges and delivery times vary by location. Please contact us for more details.'
          : 'Currently, we only ship within India. We are working on expanding our shipping options internationally.',
        category: 'shipping',
        order: 6,
        active: true
      },
      {
        id: '7',
        question: 'How do I cancel my order?',
        answer: 'Orders can be cancelled within 24 hours of placement. Visit your orders page and click on "Cancel Order" if the option is available. For assistance, contact our support team.',
        category: 'orders',
        order: 7,
        active: true
      },
      {
        id: '8',
        question: 'Are your products authentic?',
        answer: isMagikPro
          ? 'Yes, all products sold on MagikPro are 100% authentic and sourced directly from manufacturers.'
          : 'All our products are certified organic and sourced from trusted farms and manufacturers.',
        category: 'products',
        order: 8,
        active: true
      },
      {
        id: '9',
        question: 'How do I create an account?',
        answer: 'Click on the "Sign Up" button in the top right corner. Fill in your details and create a password. You can then access your account to manage orders and preferences.',
        category: 'general',
        order: 9,
        active: true
      },
      {
        id: '10',
        question: 'What should I do if I receive a damaged product?',
        answer: 'If you receive a damaged product, please contact us within 48 hours of delivery with photos of the damage. We will arrange for a replacement or refund.',
        category: 'returns',
        order: 10,
        active: true
      }
    ],
    categories: [
      { id: 'general', name: 'General', slug: 'general', count: 1 },
      { id: 'orders', name: 'Orders', slug: 'orders', count: 3 },
      { id: 'shipping', name: 'Shipping', slug: 'shipping', count: 2 },
      { id: 'returns', name: 'Returns', slug: 'returns', count: 2 },
      { id: 'payment', name: 'Payment', slug: 'payment', count: 1 },
      { id: 'products', name: 'Products', slug: 'products', count: 1 }
    ]
  };
};

export default async function FAQsPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  const isMagikPro = brand === 'magikpro';

  const { faqs, categories } = getFAQs(brand);

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative pt-10 pb-16 overflow-hidden">
        {/* Background Gradient */}
        <div 
          className="absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(135deg, ${theme.primary}08 0%, ${theme.secondary}08 100%)`,
          }}
        />

        {/* Animated Circles */}
        <div className="absolute top-0 left-0 -z-10">
          <div 
            className="w-64 h-64 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: theme.primary }}
          />
        </div>
        <div className="absolute bottom-0 right-0 -z-10">
          <div 
            className="w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: theme.secondary }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span style={{ color: theme.primary }}>Questions</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Find answers to common questions about {theme.displayName}
          </p>
        </div>
      </section>

      {/* FAQ Client Component */}
      <FAQClient 
        initialFAQs={faqs as FAQ[]}
        initialCategories={categories}
        theme={theme}
        brand={brand}
      />
    </div>
  );
}