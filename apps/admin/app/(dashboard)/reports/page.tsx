"use client";

import React, { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import ReportTabs from "@/components/reports/ReportTabs";
import SalesReportTab from "@/components/reports/SalesReportTab";
import OrdersReportTab from "@/components/reports/OrdersReportTab";
import CustomersReportTab from "@/components/reports/CustomersReportTab";

function ReportsContent() {
  const [activeTab, setActiveTab] = useState("sales");

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-1">
            Access detailed business reports and export data for your records.
          </p>
        </div>

        <ReportTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-8">
          {activeTab === "sales" && <SalesReportTab />}
          {activeTab === "orders" && <OrdersReportTab />}
          {activeTab === "customers" && <CustomersReportTab />}
        </div>
      </div>
    </Layout>
  );
}

export default function ReportsPage() {
  return (
    <ProtectedRoute>
      <ReportsContent />
    </ProtectedRoute>
  );
}
