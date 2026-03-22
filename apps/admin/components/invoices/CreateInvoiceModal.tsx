"use client";

import { useEffect, useState } from "react";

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

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-2">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b p-4">
          <h2 className="text-lg font-semibold">
            {editData ? "Edit Invoice" : "Create Invoice"}
          </h2>
          <button onClick={onClose} className="text-gray-500 text-xl">✕</button>
        </div>

        {/* STEPS */}
        <div className="flex justify-between px-6 py-3 text-sm">
          {["Customer", "Products", "Payment"].map((s, i) => (
            <div key={i} className={`flex-1 text-center ${step === i + 1 ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
              {i + 1}. {s}
            </div>
          ))}
        </div>

        <div className="p-6 space-y-4">

          {/* STEP 1 */}
          {step === 1 && (
            <div className="grid md:grid-cols-3 gap-4">

              <select
                className="border rounded-lg p-2 col-span-3"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >
                <option value="">Select Brand</option>
                {brands.map((b) => (
                  <option key={b._id} value={b._id}>{b.name}</option>
                ))}
              </select>

              <input
                placeholder="Customer Name"
                className="border rounded-lg p-2"
                value={form.customer.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    customer: { ...form.customer, name: e.target.value },
                  })
                }
              />
              <input
                placeholder="Email"
                className="border rounded-lg p-2 col-span-2"
                value={form.customer.email || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    customer: { ...form.customer, email: e.target.value },
                  })
                }
              />

              <input
                placeholder="Phone"
                className="border rounded-lg p-2"
                value={form.customer.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    customer: { ...form.customer, phone: e.target.value },
                  })
                }
              />

              <input
                placeholder="Address"
                className="border rounded-lg p-2 col-span-2"
                value={form.customer.address}
                onChange={(e) =>
                  setForm({
                    ...form,
                    customer: { ...form.customer, address: e.target.value },
                  })
                }
              />
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <div className="flex flex-col md:flex-row gap-2">
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="border rounded-lg p-2 flex-1"
                >
                  <option value="">Select Product</option>
                  {products.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name} - ₹{p.price}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="border rounded-lg p-2 w-full md:w-24"
                />

                <button
                  onClick={addItem}
                  className="bg-blue-600 text-white px-4 rounded-lg"
                >
                  Add
                </button>
              </div>

              {/* ITEMS */}
              <div className="space-y-2">
                {form.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center border p-2 rounded-lg">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span>₹{item.total}</span>
                      <button onClick={() => removeItem(i)} className="text-red-500">✕</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="text-right">
                <p>Subtotal: ₹{subtotal}</p>
                <p>GST: ₹{tax.toFixed(2)}</p>
                <p className="font-bold text-lg">Total: ₹{total.toFixed(2)}</p>
              </div>
            </>
          )}

          {/* STEP 3 */}
          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-4">

              <div className="grid md:grid-cols-3 gap-4">
                {/* PAYMENT MODE */}
                <select
                  className="border rounded-lg p-2"
                  value={form.paymentMode}
                  onChange={(e) =>
                    setForm({ ...form, paymentMode: e.target.value })
                  }
                >
                  <option value="CASH">CASH</option>
                  <option value="UPI">UPI</option>
                </select>

                {/* PAYMENT STATUS */}
                <select
                  className="border rounded-lg p-2"
                  value={form.paymentStatus}
                  onChange={(e) => {
                    const status = e.target.value;

                   
                    if (status === "PAID") {
                      setForm({
                        ...form,
                        paymentStatus: status,
                        paidAmount: total,
                      });
                    } else if (status === "UNPAID") {
                      setForm({
                        ...form,
                        paymentStatus: status,
                        paidAmount: 0,
                      });
                    } else {
                      setForm({
                        ...form,
                        paymentStatus: status,
                      });
                    }
                  }}
                >
                  <option value="UNPAID">UNPAID</option>
                 <option value="PARTIAL">PARTIALLY PAID</option>
                  <option value="PAID">PAID</option>
                </select>

                {/* PAID AMOUNT */}
                <input
                  type="number"
                  placeholder="Paid Amount"
                  className="border rounded-lg p-2"
                  value={form.paidAmount}
                  disabled={form.paymentStatus === "PAID"}
                  onChange={(e) =>
                    setForm({ ...form, paidAmount: Number(e.target.value) })
                  }
                />
              </div>


              <div className="bg-gray-50 p-4 rounded-xl space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Paid</span>
                  <span className="text-green-600">₹{form.paidAmount}</span>
                </div>

                <div className="flex justify-between font-semibold">
                  <span>Remaining</span>
                  <span className="text-red-500">
                    ₹{(total - form.paidAmount).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex justify-between p-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border"
          >
            Cancel
          </button>

          <div className="flex gap-2">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-lg border"
              >
                Back
              </button>
            )}

            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Next
              </button>
            ) : (
              <button
                onClick={() => {
                  if (!form.items.length) return alert("Add product");
                  editData ? updateInvoice() : createInvoice();
                }}
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                {editData ? "Update" : "Create Invoice"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}