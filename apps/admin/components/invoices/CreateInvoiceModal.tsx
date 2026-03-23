"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, Check, User, ShoppingBag, CreditCard, ChevronRight, ChevronLeft } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL;

interface Product {
  _id: string;
  name: string;
  price: number;
}

interface Item {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  gst: number;
  total: number;
}

export default function CreateInvoiceModal({
  open,
  onClose,
  onSuccess,
  editData,
}: any) {
  const [step, setStep] = useState(1);

  const [brands, setBrands] = useState<any[]>([]);
  const [selectedBrand, setSelectedBrand] = useState("");

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [qty, setQty] = useState(1);

  const [form, setForm] = useState({
    customer: { name: "", phone: "", email: "", address: "" },
    items: [] as Item[],
    paymentMode: "CASH",
    paymentStatus: "UNPAID",
    paidAmount: 0,
  });

  
  useEffect(() => {
    fetch(`${API}/brands`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setBrands(data.brands || []));
  }, []);

 
  useEffect(() => {
    if (!selectedBrand) return;

    fetch(`${API}/admin/products?brandId=${selectedBrand}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, [selectedBrand]);

 
  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

 
  const addItem = () => {
    const product = products.find((p) => p._id === selectedProduct);
    if (!product) return;

    const newItem: Item = {
      productId: product._id,
      name: product.name,
      quantity: qty,
      price: product.price,
      gst: 18,
      total: product.price * qty,
    };

    setForm({ ...form, items: [...form.items, newItem] });
    setSelectedProduct("");
    setQty(1);
  };

  
  const removeItem = (i: number) => {
    const updated = form.items.filter((_, index) => index !== i);
    setForm({ ...form, items: updated });
  };

  
  const subtotal = form.items.reduce((s, i) => s + i.total, 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  
  const createInvoice = async () => {
    const res = await fetch(`${API}/invoices/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        type: "DIRECT",
        ...form,
      }),
    });

    const data = await res.json();

    if (data.success) {
      onSuccess?.();
      onClose();
    } else {
      alert(data.message);
    }
  };

  
  const updateInvoice = async () => {
    const res = await fetch(`${API}/invoices/${editData._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      onSuccess?.();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]"
          >
            {/* HEADER */}
            <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {editData ? "Edit Invoice" : "Create New Invoice"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">Complete the steps below to generate an invoice</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* PROGRESS STEPS */}
            <div className="bg-gray-50/50 border-b border-gray-100 px-12 py-4 shrink-0">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-gray-200 -z-10" />
                {[
                  { label: "Customer", icon: User },
                  { label: "Products", icon: ShoppingBag },
                  { label: "Payment", icon: CreditCard }
                ].map((s, i) => {
                  const isActive = step === i + 1;
                  const isCompleted = step > i + 1;
                  const Icon = s.icon;
                  
                  return (
                    <div key={i} className="flex flex-col items-center gap-2 bg-gray-50/50 px-2">
                      <div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          isActive 
                            ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200" 
                            : isCompleted 
                              ? "border-green-500 bg-green-500 text-white" 
                              : "border-gray-300 bg-white text-gray-400"
                        }`}
                      >
                        {isCompleted ? <Check size={18} /> : <Icon size={18} />}
                      </div>
                      <span className={`text-xs font-semibold ${isActive ? "text-blue-600" : isCompleted ? "text-green-600" : "text-gray-400"}`}>
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CONTENT SCROLLABLE AREA */}
            <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Brand</label>
                        <select
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-gray-50 focus:bg-white transition-all appearance-none"
                          value={selectedBrand}
                          onChange={(e) => setSelectedBrand(e.target.value)}
                        >
                          <option value="">Select a brand...</option>
                          {brands.map((b) => (
                            <option key={b._id} value={b._id}>{b.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Customer Details</label>
                        <div className="grid md:grid-cols-2 gap-4">
                          <input
                            placeholder="Full Name"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                            value={form.customer.name}
                            onChange={(e) => setForm({ ...form, customer: { ...form.customer, name: e.target.value } })}
                          />
                          <input
                            placeholder="Phone Number"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                            value={form.customer.phone}
                            onChange={(e) => setForm({ ...form, customer: { ...form.customer, phone: e.target.value } })}
                          />
                          <input
                            placeholder="Email Address (Optional)"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all md:col-span-2"
                            value={form.customer.email || ""}
                            onChange={(e) => setForm({ ...form, customer: { ...form.customer, email: e.target.value } })}
                          />
                          <textarea
                            placeholder="Billing Address"
                            rows={3}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all md:col-span-2 resize-none"
                            value={form.customer.address}
                            onChange={(e) => setForm({ ...form, customer: { ...form.customer, address: e.target.value } })}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <label className="block text-sm font-semibold text-gray-700 mb-4">Add Products</label>
                      <div className="flex flex-col md:flex-row gap-4 items-start">
                        <div className="flex-1 w-full">
                          <select
                            value={selectedProduct}
                            onChange={(e) => setSelectedProduct(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white transition-all"
                          >
                            <option value="">Select a product...</option>
                            {products.map((p) => (
                              <option key={p._id} value={p._id}>
                                {p.name} — ₹{p.price}
                              </option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="flex gap-4 w-full md:w-auto">
                          <input
                            type="number"
                            min="1"
                            value={qty}
                            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                            className="w-24 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-center"
                          />
                          
                          <button
                            onClick={addItem}
                            disabled={!selectedProduct}
                            className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 font-medium"
                          >
                            <Plus size={18} /> Add
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* ITEMS LIST */}
                    <div className="border rounded-2xl overflow-hidden shadow-sm">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-semibold border-b">
                          <tr>
                            <th className="px-6 py-4">Product Name</th>
                            <th className="px-6 py-4 text-center">Qty</th>
                            <th className="px-6 py-4 text-right">Price</th>
                            <th className="px-6 py-4 text-right">Total</th>
                            <th className="px-6 py-4 w-10"></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {form.items.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                                No items added yet.
                              </td>
                            </tr>
                          ) : (
                            form.items.map((item, i) => (
                              <tr key={i} className="hover:bg-gray-50/50">
                                <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                <td className="px-6 py-4 text-center text-gray-600">{item.quantity}</td>
                                <td className="px-6 py-4 text-right text-gray-600">₹{item.price}</td>
                                <td className="px-6 py-4 text-right font-medium text-gray-900">₹{item.total}</td>
                                <td className="px-6 py-4 text-right">
                                  <button onClick={() => removeItem(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 size={16} />
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* TOTAL SUMMARY */}
                    <div className="flex justify-end">
                      <div className="bg-blue-50/50 p-6 rounded-2xl w-full md:w-80 space-y-3">
                        <div className="flex justify-between text-gray-600">
                          <span>Subtotal</span>
                          <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span>GST (18%)</span>
                          <span>₹{tax.toFixed(2)}</span>
                        </div>
                        <div className="border-t border-blue-100 my-2 pt-2 flex justify-between items-center">
                          <span className="font-bold text-gray-900 text-lg">Total</span>
                          <span className="font-bold text-blue-600 text-xl">₹{total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Method</label>
                          <div className="grid grid-cols-2 gap-3">
                            {["CASH", "UPI", "CARD"].map((mode) => (
                              <button
                                key={mode}
                                onClick={() => setForm({ ...form, paymentMode: mode })}
                                className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                                  form.paymentMode === mode 
                                    ? "border-blue-600 bg-blue-50 text-blue-700" 
                                    : "border-gray-200 hover:border-blue-200 hover:bg-gray-50 text-gray-600"
                                }`}
                              >
                                {mode}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Payment Status</label>
                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { val: "UNPAID", label: "Unpaid" },
                              { val: "PARTIAL", label: "Partial" },
                              { val: "PAID", label: "Paid" }
                            ].map((status) => (
                              <button
                                key={status.val}
                                onClick={() => {
                                  const val = status.val;
                                  setForm({
                                    ...form,
                                    paymentStatus: val,
                                    paidAmount: val === "PAID" ? total : val === "UNPAID" ? 0 : form.paidAmount
                                  });
                                }}
                                className={`px-2 py-3 rounded-xl border text-xs font-bold uppercase transition-all ${
                                  form.paymentStatus === status.val 
                                    ? status.val === "PAID" ? "border-green-500 bg-green-50 text-green-700"
                                    : status.val === "PARTIAL" ? "border-yellow-500 bg-yellow-50 text-yellow-700"
                                    : "border-red-500 bg-red-50 text-red-700"
                                    : "border-gray-200 hover:bg-gray-50 text-gray-500"
                                }`}
                              >
                                {status.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Amount Paid</label>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
                            <input
                              type="number"
                              className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all disabled:bg-gray-100 disabled:text-gray-400"
                              value={form.paidAmount}
                              disabled={form.paymentStatus === "PAID"}
                              onChange={(e) => setForm({ ...form, paidAmount: Number(e.target.value) })}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        
                        <div className="space-y-1 relative z-10">
                          <p className="text-slate-400 text-sm">Grand Total</p>
                          <p className="text-4xl font-bold">₹{total.toFixed(2)}</p>
                        </div>

                        <div className="space-y-4 relative z-10 mt-8">
                          <div className="flex justify-between items-center text-sm border-b border-white/10 pb-4">
                            <span className="text-slate-300">Paid Amount</span>
                            <span className="font-semibold text-green-400">+ ₹{form.paidAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-300 font-medium">Balance Due</span>
                            <span className="text-xl font-bold text-red-400">₹{(total - form.paidAmount).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* FOOTER */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center shrink-0">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-white hover:border-gray-300 transition-all shadow-xs"
              >
                Cancel
              </button>

              <div className="flex gap-3">
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-white hover:border-gray-300 transition-all flex items-center gap-2"
                  >
                    <ChevronLeft size={18} /> Back
                  </button>
                )}

                {step < 3 ? (
                  <button
                    onClick={() => {
                      // Validation could be added here
                      if (step === 1 && !form.customer.name) return alert("Please enter customer name");
                      if (step === 2 && form.items.length === 0) return alert("Please add at least one item");
                      setStep(step + 1);
                    }}
                    className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
                  >
                    Next <ChevronRight size={18} />
                  </button>
                ) : (
                  <button
                    onClick={() => editData ? updateInvoice() : createInvoice()}
                    className="px-8 py-2.5 bg-linear-to-r from-green-500 to-emerald-600 text-white rounded-xl font-medium hover:from-green-600 hover:to-emerald-700 shadow-lg shadow-green-500/25 transition-all flex items-center gap-2"
                  >
                    <Check size={18} /> {editData ? "Update Invoice" : "Create Invoice"}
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