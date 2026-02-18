"use client";

import { useAuth } from "../app/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading, token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      const storedToken = token || localStorage.getItem("token") || document.cookie.includes("adminToken");
      
      if (!storedToken) {
        console.log("No token found, redirecting to login");
        router.push("/auth/login");
      }
    }
  }, [isLoading, token, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user && !token) {
    return null;
  }

  return <>{children}</>;
}