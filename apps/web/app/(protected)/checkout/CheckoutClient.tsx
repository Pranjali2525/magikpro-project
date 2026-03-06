'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Cart } from '../../../types/cart';
import { Address } from '../../../types/address';
import { useCheckout } from '../../../lib/hooks/useCheckout';
import CheckoutSteps from '../../../components/checkout/CheckoutSteps';
import AddressSelector from '../../../components/checkout/AddressSelector';
import PaymentMethod from '../../../components/checkout/PaymentMethod';
import OrderSummary from '../../../components/checkout/OrderSummary';
import OrderSuccessModal from '../../../components/checkout/OrderSuccessModal';
import CheckoutSkeleton from '../../../components/checkout/CheckoutSkeleton';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface CheckoutClientProps {
  initialCart: Cart;
  initialAddresses: Address[];
  theme: any;
  brand: string;
}

export default function CheckoutClient({
  initialCart,
  initialAddresses,
  theme,
  brand,
}: CheckoutClientProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(
    initialAddresses.find(addr => addr.isDefault) || null
  );
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod' | null>(null);
  const [notes, setNotes] = useState('');

  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountAmount: number;
    discountType: string;
    discountValue: number;
  } | null>(null);

  // ✅ Load promo from sessionStorage on mount
  useEffect(() => {
    const savedPromo = sessionStorage.getItem('checkoutPromo');
    if (savedPromo) {
      setAppliedPromo(JSON.parse(savedPromo));
      // Clear it after loading
      sessionStorage.removeItem('checkoutPromo');
    }
  }, []);

  const router = useRouter();
  const {
    isLoading,
    isProcessing,
    error,
    orderSuccess,
    initializeRazorpayPayment,
    placeCodOrder,
    resetSuccess,
  } = useCheckout();

  const handleContinue = () => {
    if (currentStep === 1 && selectedAddress) {
      setCurrentStep(2);
    } else if (currentStep === 2 && paymentMethod) {
      setCurrentStep(3);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress || !paymentMethod) return;

    if (paymentMethod === 'razorpay') {
      await initializeRazorpayPayment(selectedAddress, appliedPromo);
    } else {
      await placeCodOrder(selectedAddress, notes, appliedPromo);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => (prev - 1) as 1 | 2 | 3);
    } else {
      router.push('/cart');
    }
  };

  if (isLoading) {
    return <CheckoutSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>{currentStep === 1 ? 'Back to Cart' : 'Back'}</span>
        </button>

        {/* Steps */}
        <CheckoutSteps currentStep={currentStep} />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-red-600">
            <AlertCircle size={18} />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Steps Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Address Selection */}
            {currentStep === 1 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <AddressSelector
                  addresses={initialAddresses}
                  selectedAddress={selectedAddress}
                  onSelect={setSelectedAddress}
                  theme={theme}
                />
              </div>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 2 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <PaymentMethod
                  selectedMethod={paymentMethod}
                  onSelect={setPaymentMethod}
                  theme={theme}
                />

                {/* Notes for Delivery (Optional) */}
                {paymentMethod === 'cod' && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Instructions (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Leave at gate, Call before delivery..."
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Review & Place Order */}
            {currentStep === 3 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4">Review Your Order</h3>

                {/* Selected Address */}
                {selectedAddress && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Delivery Address</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="font-medium">{selectedAddress.name}</p>
                      <p className="text-sm text-gray-600">{selectedAddress.phone}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {selectedAddress.addressLine1}
                        {selectedAddress.addressLine2 && `, ${selectedAddress.addressLine2}`}
                        {selectedAddress.landmark && `, ${selectedAddress.landmark}`}
                      </p>
                      <p className="text-sm text-gray-600">
                        {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}
                      </p>
                    </div>
                  </div>
                )}

                {/* Payment Method */}
                {paymentMethod && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Payment Method</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="font-medium">
                        {paymentMethod === 'razorpay' ? 'Online Payment' : 'Cash on Delivery'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Notes */}
                {notes && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Delivery Notes</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600">{notes}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Continue/Place Order Button */}
            {currentStep < 3 ? (
              <button
                onClick={handleContinue}
                disabled={
                  (currentStep === 1 && !selectedAddress) ||
                  (currentStep === 2 && !paymentMethod)
                }
                className={`w-full py-3 px-6 rounded-lg text-white font-semibold transition-all ${
                  theme.name === 'magikpro'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className={`w-full py-3 px-6 rounded-lg text-white font-semibold transition-all ${
                  theme.name === 'magikpro'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                } disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2`}
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Place Order</span>
                )}
              </button>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary cart={initialCart} theme={theme} appliedPromo={appliedPromo} />
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <OrderSuccessModal
        isOpen={!!orderSuccess}
        onClose={() => {
          resetSuccess();
          router.push('/orders');
        }}
        order={orderSuccess}
        theme={theme}
      />
    </div>
  );
}