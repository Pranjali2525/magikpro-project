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

  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedBrand, setSelectedBrand] = useState("");

  const [tableData, setTableData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalTax: 0
  });

  useEffect(() => {
    fetchBrands();
    fetchStats();
    fetchTableData();
  }, [selectedBrand, startDate, endDate, page]);

  useEffect(() => {
    fetchBrands();
    fetchStats();
  }, [selectedBrand, startDate, endDate]);

  const fetchTableData = async () => {
    try {
      const data = await reportService.getSalesReportTable({
        brandId: selectedBrand,
        startDate,
        endDate,
        page,
        limit: 10
      });

      if (data.success) {
        setTableData(data.data);
        setTotal(data.pagination.total);
      }
    } catch (err) {
      console.error(err);
    }
  };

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
        setStats({
          totalSales: data.stats.overview.totalRevenue || 0,
          totalOrders: data.stats.overview.totalOrders || 0,
          totalTax: (data.stats.overview.totalRevenue * 0.18) || 0,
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



      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Order</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Brand</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Payment</th>
              </tr>
            </thead>

            <tbody>
              {tableData.map((row, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-3 font-medium">{row.orderNumber}</td>
                  <td className="px-4 py-3">{row.date}</td>
                  <td className="px-4 py-3">{row.brandName}</td>
                  <td className="px-4 py-3">{row.customerName}</td>
                  <td className="px-4 py-3">₹{row.totalAmount}</td>
                  <td className="px-4 py-3 capitalize">{row.paymentMethod}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {page} / {Math.ceil(total / 10)}
          </span>

          <button
            disabled={page * 10 >= total}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
