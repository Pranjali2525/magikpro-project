"use client";

import React, { useState, useEffect } from "react";
import { Download, Calendar, Filter, TrendingUp, ShoppingBag, Landmark, Loader2 } from "lucide-react";
import { reportService } from "@/services/report.service";
import { orderService } from "@/services/order.service";
import { brandService } from "@/services/brand.service";
import { motion } from "framer-motion";
import Pagination from "../ui/Pagination";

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
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none bg-white dark:bg-slate-900 dark:text-white"
            />
            <span className="text-slate-400">to</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none bg-white dark:bg-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none min-w-40 bg-white dark:bg-slate-900 dark:text-white"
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
            className="ml-auto flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-200 dark:shadow-blue-900/30"
          >
            {exporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">Export CSV</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Total Sales" 
          value={`₹${stats.totalSales.toLocaleString()}`} 
          icon={TrendingUp} 
          color="blue" 
          delay={0.1}
        />
        <StatCard 
          label="Total Orders" 
          value={stats.totalOrders} 
          icon={ShoppingBag} 
          color="emerald" 
          delay={0.2}
        />
        <StatCard 
          label="Total Tax (Est.)" 
          value={`₹${stats.totalTax.toLocaleString()}`} 
          icon={Landmark} 
          color="orange" 
          delay={0.3}
        />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs uppercase font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">Order</th>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-left">Brand</th>
                <th className="px-6 py-4 text-left">Customer</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-center">Payment</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {tableData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-500 dark:text-slate-400">
                    No sales data found for this period
                  </td>
                </tr>
              ) : (
                tableData.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-mono font-semibold text-blue-600 dark:text-blue-400">
                      {row.orderNumber}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{row.date}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{row.brandName}</td>
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">{row.customerName}</td>
                    <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-white">
                      ₹{row.totalAmount?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center capitalize text-slate-600 dark:text-slate-400">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        row.paymentMethod === 'cod' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                        row.paymentMethod === 'prepaid' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                      }`}>
                        {row.paymentMethod || 'N/A'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {total > 0 && (
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(total / 10)}
            totalItems={total}
            pageSize={10}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color, delay }: { label: string, value: string | number, icon: any, color: "blue" | "emerald" | "orange", delay: number }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</h3>
        </div>
        <div className={`p-3.5 rounded-xl ${styles[color]} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
}
