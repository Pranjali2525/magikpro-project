// components/orders/CreateOrderModal.tsx
"use client";

import { useState, useEffect } from "react";
import { orderService } from "@/services/order.service";
import { Brand } from "@/types/brand.types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, User, Phone, Mail, MapPin, 
  ShoppingBag, CreditCard, CheckCircle2, 
  ArrowRight, ArrowLeft, Plus, Trash2, 
  Loader2, Package, Search, Building2,
  Map, Flag, Banknote, StickyNote,
  Truck, Tag, Percent, Check
} from "lucide-react";

interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  images?: string[];
}

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  brands: Brand[];
  selectedBrand?: Brand | null;
  onSuccess: () => void;
}

// Initial empty form state
const initialFormState = {
  brandId: "",
  customer: {
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India"
  },
  items: [] as OrderItem[],
  subtotal: 0,
  tax: 0,
  shippingCost: 0,
  discount: 0,
  totalAmount: 0,
  paymentMethod: "cash",
  paymentStatus: "pending",
  orderStatus: "pending",
  notes: ""
};
const indianCities = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Patna",
  "Vadodara",
  "Ghaziabad",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Varanasi",
  "Srinagar",
  "Aurangabad",
  "Dhanbad",
  "Amritsar",
  "Navi Mumbai",
  "Allahabad",
  "Ranchi",
  "Howrah",
  "Coimbatore",
  "Jabalpur",
  "Gwalior",
  "Vijayawada",
  "Jodhpur",
  "Madurai",
  "Raipur",
  "Kota",
  "Chandigarh",
  "Guwahati",
  "Solapur",
  "Hubli",
  "Mysuru",
  "Tiruchirappalli",
  "Salem",
  "Aligarh",
];

export default function CreateOrderModal({ 
  isOpen, 
  onClose, 
  brands, 
  selectedBrand: initialBrand,
  onSuccess 
}: CreateOrderModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [error, setError] = useState("");
  
  // Form state - reset when modal opens
  const [formData, setFormData] = useState(initialFormState);

  // Current product selection
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  // Derived state for totals - Calculated during render to avoid double renders
  const subtotal = formData.items.reduce((sum, item) => sum + item.total, 0);
  const totalAmount = subtotal + formData.tax + formData.shippingCost - formData.discount;

  // Reset everything when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      // Reset to initial state when opening
      setStep(1);
      setError("");
      setFormData({
        ...initialFormState,
        brandId: initialBrand?._id || "" // Set initial brand if provided
      });
      setSelectedProduct("");
      setSelectedQuantity(1);
      setProducts([]);
    }
  }, [isOpen, initialBrand]);

  // Load products when brand changes
  useEffect(() => {
    if (formData.brandId) {
      fetchProducts(formData.brandId);
    } else {
      setProducts([]);
    }
  }, [formData.brandId]);

  const handleBrandChange = (newBrandId: string) => {
    if (newBrandId === formData.brandId) return;

    // If brand is changed, reset items and totals, but keep customer info
    setFormData(prev => ({
      ...initialFormState,
      brandId: newBrandId,
      customer: prev.customer,
    }));
    
    // Reset product selection UI
    setProducts([]);
    setSelectedProduct("");
    setSelectedQuantity(1);
    setError(""); // Clear any previous item-related errors
  };

  const fetchProducts = async (brandId: string) => {
    setLoadingProducts(true);
    try {
      const response = await orderService.getProductsByBrand(brandId);
      if (response.success) {
        setProducts(response.products || []);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleAddItem = () => {
    if (!selectedProduct) {
      setError("Please select a product");
      return;
    }

    const product = products.find(p => p._id === selectedProduct);
    if (!product) return;

    if (product.stock < selectedQuantity) {
      setError(`Only ${product.stock} items available in stock`);
      return;
    }

    const existingItemIndex = formData.items.findIndex(item => item.productId === selectedProduct);
    
    if (existingItemIndex >= 0) {
      // Update existing item
      const updatedItems = [...formData.items];
      const newQuantity = updatedItems[existingItemIndex].quantity + selectedQuantity;
      
      if (product.stock < newQuantity) {
        setError(`Only ${product.stock} items available in stock`);
        return;
      }

      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        quantity: newQuantity,
        total: product.price * newQuantity
      };
      
      setFormData({ ...formData, items: updatedItems });
    } else {
      // Add new item
      const newItem = {
        productId: product._id,
        name: product.name,
        quantity: selectedQuantity,
        price: product.price,
        total: product.price * selectedQuantity
      };
      
      setFormData({
        ...formData,
        items: [...formData.items, newItem]
      });
    }

    // Reset selection
    setSelectedProduct("");
    setSelectedQuantity(1);
    setError("");
  };

  const handleRemoveItem = (index: number) => {
    const updatedItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: updatedItems });
  };

  const handleNext = () => {
    // Validate current step before proceeding
    if (step === 1) {
      if (!formData.brandId) {
        setError("Please select a brand");
        return;
      }
      if (!formData.customer.name || !formData.customer.phone || !formData.customer.email || !formData.customer.address) {
        setError("Please fill all required customer fields");
        return;
      }
    }
    
    if (step === 2) {
      if (formData.items.length === 0) {
        setError("Please add at least one product");
        return;
      }
    }
    
    setError("");
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setError("");
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault(); // Prevent default form submission
    
    if (formData.items.length === 0) {
      setError("Please add at least one product");
      return;
    }

    setLoading(true);
    setError("");

    // Construct payload with derived totals
    const orderPayload = {
      ...formData,
      subtotal,
      totalAmount
    };

    try {
      const response = await orderService.createOrder(orderPayload);
      if (response.success) {
        onSuccess();
        handleClose();
      } else {
        setError(response.message || "Failed to create order");
      }
    } catch (error: any) {
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    // Reset everything before closing
    setStep(1);
    setError("");
    setFormData(initialFormState);
    setSelectedProduct("");
    setSelectedQuantity(1);
    setProducts([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white">Create Order</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Manual order entry</p>
                </div>
              </div>
              <button 
                onClick={handleClose} 
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Indicator */}
            <div className="px-8 pt-6 pb-2 bg-slate-50/50 dark:bg-slate-800/20">
              <div className="flex items-center justify-center max-w-2xl mx-auto">
                {[
                  { num: 1, label: "Customer" },
                  { num: 2, label: "Products" },
                  { num: 3, label: "Review" }
                ].map((s, idx) => (
                  <div key={s.num} className="flex items-center">
                    <div className={`flex flex-col items-center gap-1 ${step >= s.num ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-600'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                        step >= s.num 
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20 scale-110' 
                          : 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700'
                      }`}>
                        {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                      </div>
                      <span className="text-xs font-semibold">{s.label}</span>
                    </div>
                    {idx < 2 && (
                      <div className={`w-20 sm:w-32 h-0.5 mx-2 sm:mx-4 rounded-full transition-colors duration-300 mb-4 ${
                        step > s.num ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                
                {/* Step 1: Customer Details */}
                {step === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                
                {/* Brand Selection */}
                <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Brand <span className="text-red-500">*</span>
                  </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <Building2 className="w-4 h-4" />
                        </div>
                  <select
                    required
                    value={formData.brandId}
                    onChange={(e) => handleBrandChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="">Select Brand</option>
                    {brands.map((brand) => (
                      <option key={brand._id} value={brand._id}>{brand.name}</option>
                    ))}
                  </select>
                </div>
                    </div>
                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Customer Name <span className="text-red-500">*</span>
                    </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <User className="w-4 h-4" />
                          </div>
                    <input
                      type="text"
                      required
                      value={formData.customer.name}
                      onChange={(e) => setFormData({
                        ...formData,
                        customer: { ...formData.customer, name: e.target.value }
                      })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                      placeholder="John Doe"
                    />
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Phone <span className="text-red-500">*</span>
                    </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Phone className="w-4 h-4" />
                          </div>
                    <input
                      type="tel"
                      required
                      value={formData.customer.phone}
                      onChange={(e) => setFormData({
                        ...formData,
                        customer: { ...formData.customer, phone: e.target.value }
                      })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                      placeholder="9876543210"
                    />
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Mail className="w-4 h-4" />
                          </div>
                    <input
                      type="email"
                      required
                      value={formData.customer.email}
                      onChange={(e) => setFormData({
                        ...formData,
                        customer: { ...formData.customer, email: e.target.value }
                      })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                      placeholder="john@example.com"
                    />
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Address <span className="text-red-500">*</span>
                    </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <MapPin className="w-4 h-4" />
                          </div>
                    <input
                      type="text"
                      required
                      value={formData.customer.address}
                      onChange={(e) => setFormData({
                        ...formData,
                        customer: { ...formData.customer, address: e.target.value }
                      })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                      placeholder="123 Main St"
                    />
                  </div>
                      </div>

                 <div>
  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
    City
  </label>

  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
      <Building2 className="w-4 h-4" />
    </div>

    {formData.customer.country === "India" ? (
      <select
        value={formData.customer.city}
        onChange={(e) =>
          setFormData({
            ...formData,
            customer: { ...formData.customer, city: e.target.value },
          })
        }
        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="">Select City</option>

        {indianCities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    ) : (
      <input
        type="text"
        value={formData.customer.city}
        onChange={(e) =>
          setFormData({
            ...formData,
            customer: { ...formData.customer, city: e.target.value },
          })
        }
        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
        placeholder="Enter City"
      />
    )}
  </div>
</div>

               <div>
  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
    State
  </label>

  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
      <Map className="w-4 h-4" />
    </div>

    <select
      value={formData.customer.state}
      onChange={(e) =>
        setFormData({
          ...formData,
          customer: { ...formData.customer, state: e.target.value },
        })
      }
      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
    >
      <option value="">Select State</option>

      {/* States */}
      <option>Andhra Pradesh</option>
      <option>Arunachal Pradesh</option>
      <option>Assam</option>
      <option>Bihar</option>
      <option>Chhattisgarh</option>
      <option>Goa</option>
      <option>Gujarat</option>
      <option>Haryana</option>
      <option>Himachal Pradesh</option>
      <option>Jharkhand</option>
      <option>Karnataka</option>
      <option>Kerala</option>
      <option>Madhya Pradesh</option>
      <option>Maharashtra</option>
      <option>Manipur</option>
      <option>Meghalaya</option>
      <option>Mizoram</option>
      <option>Nagaland</option>
      <option>Odisha</option>
      <option>Punjab</option>
      <option>Rajasthan</option>
      <option>Sikkim</option>
      <option>Tamil Nadu</option>
      <option>Telangana</option>
      <option>Tripura</option>
      <option>Uttar Pradesh</option>
      <option>Uttarakhand</option>
      <option>West Bengal</option>

      {/* Union Territories */}
      <option>Andaman and Nicobar Islands</option>
      <option>Chandigarh</option>
      <option>Dadra and Nagar Haveli and Daman and Diu</option>
      <option>Delhi</option>
      <option>Jammu and Kashmir</option>
      <option>Ladakh</option>
      <option>Lakshadweep</option>
      <option>Puducherry</option>
    </select>
  </div>
</div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Pincode</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <MapPin className="w-4 h-4" />
                          </div>
                    <input
                      type="text"
                      value={formData.customer.pincode}
                      onChange={(e) => setFormData({
                        ...formData,
                        customer: { ...formData.customer, pincode: e.target.value }
                      })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                      </div>

                  <div>
  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
    Country
  </label>

  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
      <Flag className="w-4 h-4" />
    </div>

    <select
      value={formData.customer.country}
      onChange={(e) =>
        setFormData({
          ...formData,
          customer: { ...formData.customer, country: e.target.value },
        })
      }
      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
    >
      <option value="">Select Country</option>

      <option>India</option>
      <option>United States</option>
      <option>United Kingdom</option>
      <option>Canada</option>
      <option>Australia</option>
      <option>Germany</option>
      <option>France</option>
      <option>Italy</option>
      <option>Spain</option>
      <option>Netherlands</option>
      <option>Singapore</option>
      <option>United Arab Emirates</option>
      <option>Saudi Arabia</option>
      <option>Japan</option>
      <option>China</option>
      <option>South Korea</option>
      <option>Brazil</option>
      <option>South Africa</option>
      <option>New Zealand</option>
      <option>Mexico</option>
    </select>
  </div>
</div>
                  </motion.div>
            )}

            {/* Step 2: Products */}
            {step === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >

                {/* Product Selection */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/50">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                        <Plus className="w-4 h-4 text-blue-500" />
                        Add Item
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-6">
                          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Select Product</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                              <Search className="w-4 h-4" />
                            </div>
                    <div>
                      <select
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white dark:bg-slate-800 dark:text-slate-100"
                        disabled={!formData.brandId || loadingProducts}
                      >
                        <option value="">Choose product</option>
                        {products.map((product) => (
                          <option key={product._id} value={product._id}>
                            {product.name} - ₹{product.price} (Stock: {product.stock})
                          </option>
                        ))}
                      </select>
                    </div>
                          </div>
                        </div>

                        <div className="md:col-span-3">
                          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Quantity</label>
                      <input
                        type="number"
                        min="1"
                        max={products.find(p => p._id === selectedProduct)?.stock}
                        value={selectedQuantity}
                        onChange={(e) => setSelectedQuantity(parseInt(e.target.value) || 1)}
                            className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>

                        <div className="md:col-span-3 flex items-end">
                      <button
                        type="button"
                        onClick={handleAddItem}
                        disabled={!selectedProduct || !formData.brandId}
                            className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-md shadow-blue-200 dark:shadow-none font-medium flex items-center justify-center gap-2"
                      >
                            <Plus className="w-4 h-4" />
                            Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* Items List */}
                {formData.items.length > 0 ? (
                      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm">
                        <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
                          <thead className="bg-slate-50/50 dark:bg-slate-800/50">
                        <tr>
                              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Product</th>
                              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Price</th>
                              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Qty</th>
                              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total</th>
                              <th className="px-5 py-3 text-right"></th>
                        </tr>
                      </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {formData.items.map((item, index) => (
                          <tr key={index}>
                                <td className="px-5 py-3 text-sm font-medium text-slate-900 dark:text-slate-100">{item.name}</td>
                                <td className="px-5 py-3 text-sm text-slate-600 dark:text-slate-400">₹{item.price}</td>
                                <td className="px-5 py-3 text-sm text-slate-600 dark:text-slate-400">{item.quantity}</td>
                                <td className="px-5 py-3 text-sm font-semibold text-slate-900 dark:text-white">₹{item.total}</td>
                                <td className="px-5 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => handleRemoveItem(index)}
                                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              >
                                    <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ): (
                  <div className="text-center py-8 text-gray-500">
                    No products added yet. Select products above.
                  </div>)
                  }

                {/* Subtotal Display */}
                {formData.items.length > 0 && (
                      <div className="text-right text-lg font-bold text-slate-800 dark:text-white">
                    Subtotal: ₹{subtotal}
                  </div>
                )}
                  </motion.div>
            )}

            {/* Step 3: Payment & Review */}
            {step === 3 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Tax (₹)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Percent className="w-4 h-4" />
                          </div>
                    <input
                      type="number"
                      min="0"
                      value={formData.tax}
                      onChange={(e) => setFormData({ ...formData, tax: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Shipping Cost (₹)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Truck className="w-4 h-4" />
                          </div>
                    <input
                      type="number"
                      min="0"
                      value={formData.shippingCost}
                      onChange={(e) => setFormData({ ...formData, shippingCost: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Discount (₹)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Tag className="w-4 h-4" />
                          </div>
                    <input
                      type="number"
                      min="0"
                      value={formData.discount}
                      onChange={(e) => setFormData({ ...formData, discount: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Payment Method</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <CreditCard className="w-4 h-4" />
                          </div>
                    <select
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="cash">Cash</option>
                      <option value="card">Card</option>
                      <option value="upi">UPI</option>
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="razorpay">Razorpay</option>
                    </select>
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Payment Status</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Banknote className="w-4 h-4" />
                          </div>
                    <select
                      value={formData.paymentStatus}
                      onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </div>
                      </div>

                  <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Order Status</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Package className="w-4 h-4" />
                          </div>
                    <select
                      value={formData.orderStatus}
                      onChange={(e) => setFormData({ ...formData, orderStatus: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="returned">Returned</option>
                    </select>
                  </div>
                      </div>

                  <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Notes</label>
                        <div className="relative">
                          <div className="absolute top-3 left-3 text-slate-400">
                            <StickyNote className="w-4 h-4" />
                          </div>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100 resize-none"
                      placeholder="Any additional notes..."
                    />
                  </div>
                      </div>
                </div>

                {/* Order Summary */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/50">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4">Order Summary</h4>
                      <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span className="font-medium text-slate-900 dark:text-slate-200">₹{subtotal.toLocaleString()}</span>
                    </div>
                    {formData.tax > 0 && (
                      <div className="flex justify-between">
                            <span>Tax</span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">+ ₹{formData.tax.toLocaleString()}</span>
                      </div>
                    )}
                    {formData.shippingCost > 0 && (
                      <div className="flex justify-between">
                            <span>Shipping</span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">+ ₹{formData.shippingCost.toLocaleString()}</span>
                      </div>
                    )}
                    {formData.discount > 0 && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                            <span>Discount</span>
                            <span>- ₹{formData.discount.toLocaleString()}</span>
                      </div>
                    )}
                        <div className="border-t border-slate-200 dark:border-slate-700 pt-3 mt-2 flex justify-between items-end">
                          <span className="font-bold text-slate-800 dark:text-white">Total Amount</span>
                          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                  </motion.div>
            )}
              </form>
            </div>

            {/* Error Message */}
            {error && (
              <div className="px-6 pb-2">
                <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-xl font-medium border border-red-100 dark:border-red-800/50 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                {error}
              </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between rounded-b-2xl">
              <div>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </button>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-blue-900/30 hover:shadow-blue-300 flex items-center gap-2"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="px-8 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 disabled:opacity-70 transition-all shadow-lg shadow-emerald-200 dark:shadow-emerald-900/30 hover:shadow-emerald-300 flex items-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    {loading ? "Creating..." : "Confirm Order"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
      
    </AnimatePresence>
  );
}