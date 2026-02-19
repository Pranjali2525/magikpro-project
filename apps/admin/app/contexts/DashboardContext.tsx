// contexts/DashboardContext.tsx
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { dashboardService } from "@/services/dashboard.service";
import { DashboardData } from "@/types/dashboard.types";

interface DashboardContextType {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await dashboardService.getDashboardData();
      if (response.success) {
        setData(response.data);
      } else {
        setError(response.message || "Failed to fetch dashboard data");
      }
    } catch (error) {
      setError("Error fetching dashboard data");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        data,
        loading,
        error,
        refreshData: fetchDashboardData
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}