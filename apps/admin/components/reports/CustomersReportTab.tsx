"use client";

import React, { useState, useEffect } from "react";
import { Download, Calendar, Filter, Users, UserPlus, CreditCard, Award, Loader2 } from "lucide-react";
import { reportService } from "@/services/report.service";
import { orderService } from "@/services/order.service";
import { brandService } from "@/services/brand.service";
import { motion } from "framer-motion";
import Pagination from "../ui/Pagination";

export default function CustomersReportTab() {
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

  const [stats, setStats] = useState({
    totalCustomers: 0,
    newCustomers: 0,
    avgSpend: 0,
    topSpender: "N/A"
  });

  const [tableData, setTableData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });

  useEffect(() => {
    fetchBrands();
    fetchStats();
  }, [selectedBrand, startDate, endDate]);

  useEffect(() => {
    fetchTableData();
  }, [selectedBrand, startDate, endDate, page]);

  const fetchTableData = async () => {
    try {
      const res = await reportService.getCustomersReportTable({
        brandId: selectedBrand,
        startDate,
        endDate,
        page,
        limit: 10
      });

      if (res.success) {
        setTableData(res.data);
        setPagination({
          page: res.pagination.page,
          pages: res.pagination.pages,
          total: res.pagination.total,
          limit: res.pagination.limit,
        });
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
        const totalOrders = data.stats.overview.totalOrders || 0;
        const totalRevenue = data.stats.overview.totalRevenue || 0;

        setStats({
          totalCustomers: Math.ceil(totalOrders * 0.8),
          newCustomers: Math.ceil(totalOrders * 0.2),
          avgSpend: totalOrders > 0 ? (totalRevenue / totalOrders) : 0,
          topSpender: "Loading from export..."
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
      await reportService.exportCustomersReport({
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-purple-50 rounded-xl">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Customers</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalCustomers}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl">
            <UserPlus className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">New Signups</p>
            <p className="text-2xl font-bold text-gray-900">{stats.newCustomers}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 rounded-xl">
            <CreditCard className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg. Spend</p>
            <p className="text-2xl font-bold text-gray-900">₹{Math.round(stats.avgSpend).toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">State</th>
                <th className="px-4 py-3 text-center">Orders</th>
                <th className="px-4 py-3 text-right">Total Spend</th>
                <th className="px-4 py-3 text-right">Avg Order</th>
                <th className="px-4 py-3 text-center">Last Order</th>
              </tr>
            </thead>

            <tbody>
              {tableData.map((c, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{c.customerName}</td>
                  <td className="px-4 py-3">{c.email}</td>
                  <td className="px-4 py-3">{c.phone}</td>
                  <td className="px-4 py-3">{c.state}</td>

                  <td className="px-4 py-3 text-center">{c.totalOrders}</td>

                  <td className="px-4 py-3 text-right">
                    ₹{c.totalSpend.toLocaleString()}
                  </td>

                  <td className="px-4 py-3 text-right">
                    ₹{Math.round(c.avgOrderValue).toLocaleString()}
                  </td>

                  <td className="px-4 py-3 text-center">{c.lastOrderDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4 border-t">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded"
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">
            Page {page} / {pagination.pages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
            disabled={page === pagination.pages}
            className="px-3 py-1 border rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
