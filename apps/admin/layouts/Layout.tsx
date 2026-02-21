import React from "react";
import Sidebar from "./../components/Sidebar";
import Navbar from "@/components/Navbar";


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Navbar />
      <main className="flex-1 p-6 bg-gray-50 pt-20">{children}</main>
      </div>
    </div>
  );
}