"use client";

import React, { useState, useEffect } from "react";
import { Download, Calendar, Filter, ShoppingBag, Clock, CheckCircle, XCircle } from "lucide-react";
import { reportService } from "@/services/report.service";
import { orderService } from "@/services/order.service";
import { brandService } from "@/services/brand.service";

export default function OrdersReportTab() {
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [brands, setBrands] = useState<any[]>([]);
  
  // Filters
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedBrand, setSelectedBrand] = useState("");

  // Summary Stats
  const [stats, setStats] = useState({
    totalOrders: 0,
    pending: 0,
    delivered: 0,
    cancelled: 0
  });

  useEffect(() => {
    fetchBrands();
    fetchStats();
  }, [selectedBrand, startDate, endDate]);

  const fetchBrands = async () => {
    try {
        const data = await brandService.getBrands();
        if (data.success) {
            setBrands(data.brands);
        }
    } catch (err) {
        console.error("Error fetching brands:", err);
    }
  };

  const fetchStats = async () => {
    setLoading(true);
    try {
        const data = await orderService.getOrderStats(selectedBrand);
        if (data.success) {
            const byStatus = data.stats.byStatus || [];
            setStats({
                totalOrders: data.stats.overview.totalOrders || 0,
                pending: byStatus.find((s: any) => s._id === "pending")?.count || 0,
                delivered: byStatus.find((s: any) => s._id === "delivered")?.count || 0,
                cancelled: byStatus.find((s: any) => s._id === "cancelled")?.count || 0,
            });
        }
    } catch (err) {
        console.error("Error fetching stats:", err);
    } finally {
        setLoading(false);
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await reportService.exportOrdersReport({
        brandId: selectedBrand,
        startDate,
        endDate
      });
    } catch (err: any) {
      alert(err.message || "Export failed");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Filters Section */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <span className="text-gray-400">to</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none min-w-40"
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleExport}
            disabled={exporting}
            className={`
              ml-auto flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all
              ${exporting ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            {exporting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <ShoppingBag className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-50 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Delivered</p>
            <p className="text-2xl font-bold text-gray-900">{stats.delivered}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-red-50 rounded-xl">
            <XCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Cancelled</p>
            <p className="text-2xl font-bold text-gray-900">{stats.cancelled}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center space-y-4">
        <div className="max-w-md mx-auto">
            <h3 className="text-lg font-medium text-gray-900">Download Detailed Order History</h3>
            <p className="text-gray-500 mt-2">
                Generate a comprehensive spreadsheet containing all order details, including customer info, payment status, and order tracking information for the selected period.
            </p>
            <div className="mt-6 flex justify-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Customer Details
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Payment Status
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                    Order Timeline
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
