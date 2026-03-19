"use client";

import React, { useState, useEffect } from "react";
import { Download, Calendar, Filter, TrendingUp, ShoppingBag, Landmark } from "lucide-react";
import { reportService } from "@/services/report.service";
import { orderService } from "@/services/order.service";
import { brandService } from "@/services/brand.service";

export default function SalesReportTab() {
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

  // Summary Stats (Mock or derived from elsewhere)
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalTax: 0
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
        // Ideally we'd have a specific stats API for date range
        // For now, let's use getOrderStats if it supports brandId
        const data = await orderService.getOrderStats(selectedBrand);
        if (data.success) {
            setStats({
                totalSales: data.stats.overview.totalRevenue || 0,
                totalOrders: data.stats.overview.totalOrders || 0,
                totalTax: (data.stats.overview.totalRevenue * 0.18) || 0, // Mock tax calculation if not available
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
      await reportService.exportSalesReport({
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Sales</p>
            <p className="text-2xl font-bold text-gray-900">₹{stats.totalSales.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <ShoppingBag className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl">
            <Landmark className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Tax (Est.)</p>
            <p className="text-2xl font-bold text-gray-900">₹{stats.totalTax.toLocaleString()}</p>
          </div>
        </div>
      </div>



      <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center space-y-4">
        <div className="max-w-md mx-auto">
            <h3 className="text-lg font-medium text-gray-900">Financial Data Export</h3>
            <p className="text-gray-500 mt-2">
                Download a specialized CSV report for your Chartered Accountant (CA). This report includes tax breakdowns, subtotals, and net revenue for the selected period.
            </p>
            <div className="mt-6 flex justify-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Tax Breakdown
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Net Revenue
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    Itemized Sales
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
