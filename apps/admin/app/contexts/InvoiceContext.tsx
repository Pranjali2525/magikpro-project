// src/contexts/InvoiceContext.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

const InvoiceContext = createContext<any>(null);

export const InvoiceProvider = ({ children }: any) => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchInvoices = async () => {
    setLoading(true);
    const res = await fetch(`${API}/invoices`);
    const data = await res.json();
    setInvoices(data.data || []);
    setLoading(false);
  };

  const createInvoice = async (payload: any) => {
    const res = await fetch(`${API}/invoices/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    return await res.json();
  };

  const deleteInvoice = async (id: string) => {
    await fetch(`${API}/api/invoices/${id}`, {
      method: "DELETE",
    });
    fetchInvoices();
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <InvoiceContext.Provider
      value={{ invoices, loading, fetchInvoices, createInvoice, deleteInvoice }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoices = () => useContext(InvoiceContext);