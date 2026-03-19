"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { brandService } from "@/services/brand.service";

export default function AddInventoryModal({
  isOpen,
  onClose,
  onSave,
  editData
}: any) {

  const [brands, setBrands] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    sku: "",
    image: "",
    price: "",
    stock: "",
    brand: "",
    gst: 0
  });

  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name || "",
        description: editData.description || "",
        sku: editData.sku || "",
        image: editData.image || "",
        price: editData.price || "",
        stock: editData.stock || "",
        brand: editData.brand?._id || "",
        gst: editData.gst || 0
      });
    } else {
      setForm({
        name: "",
        description: "",
        sku: "",
        image: "",
        price: "",
        stock: "",
        brand: "",
        gst: 0
      });
    }
  }, [editData]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const loadBrands = async () => {
      const res = await brandService.getBrands();
      setBrands(res.brands || []);
    };

    loadBrands();
  }, []);
  const handleSubmit = () => {
    onSave({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      gst: Number(form.gst)
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      {/* MODAL */}
      <div className="bg-white w-162.5 rounded-xl shadow-lg">

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">
            {editData ? "Edit Inventory" : "Add Inventory"}
          </h2>

          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5">

          {/* ROW 1 */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium">
                Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                SKU *
              </label>
              <input
                name="sku"
                value={form.sku}
                onChange={handleChange}
                placeholder="Enter SKU"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

          </div>

          {/* ROW 2 */}
          <div className="grid grid-cols-3 gap-4">

            <div>
              <label className="text-sm font-medium">
                Price *
              </label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="Enter price"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                GST (%)
              </label>
              <input

                name="gst"
                type="number"
                value={form.gst}
                onChange={handleChange}
                placeholder="Enter GST %"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {form.price && (
                <p className="text-xs text-gray-500 mt-1">
                  Final Price: ₹
                  {(
                    Number(form.price) +
                    (Number(form.price) * Number(form.gst || 0)) / 100
                  ).toFixed(0)}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium">
                Stock *
              </label>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                placeholder="Enter stock"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

          </div>

          {/* ROW 3 */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium">
                Image URL
              </label>
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="Paste image URL"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Description
              </label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short description"
                className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>


          </div>

          {/* BRAND */}
          <div>
            <label className="text-sm font-medium">
              Brand *
            </label>

            <select
              name="brand"
              value={form.brand}
              onChange={handleChange}
              className="w-full border mt-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Select Brand</option>

              {brands.map((b: any) => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
}