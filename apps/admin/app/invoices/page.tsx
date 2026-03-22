"use client";

import Layout from "@/layouts/Layout";
import { InvoiceProvider, useInvoices } from "../contexts/InvoiceContext";
import InvoiceTable from "../../components/invoices/InvoiceTable";
import CreateInvoiceModal from "../../components/invoices/CreateInvoiceModal";
import { useState } from "react";

function InvoiceContent() {
  const { invoices, loading } = useInvoices();

  const [open, setOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const API = process.env.NEXT_PUBLIC_API_URL;

  const handleEdit = (inv: any) => {
    console.log("EDIT CLICKED", inv);
    setSelectedInvoice(inv);
    setOpen(true);
  };
  const handleDelete = async (id: string) => {
  try {
    const res = await fetch(`${API}/invoices/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();

    if (data.success) {
      alert("Deleted ");
      window.location.reload(); 
    } else {
      alert("Delete failed");
    }
  } catch (err) {
    console.error(err);
    alert("Error deleting invoice");
  }
};

  return (
    <Layout>
      <div className="space-y-6">

        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Invoices</h1>
            <p className="text-sm text-gray-500">
              Manage all invoices
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedInvoice(null); // create mode
              setOpen(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Create Invoice
          </button>
        </div>

        <InvoiceTable
          invoices={invoices}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}   
        />

        <CreateInvoiceModal
          open={open}
          onClose={() => {
            setOpen(false);
            setSelectedInvoice(null);
          }}
          onSuccess={() => window.location.reload()}
          editData={selectedInvoice}   
        />

      </div>
    </Layout>
  );
}

export default function Page() {
  return (
    <InvoiceProvider>
      <InvoiceContent />
    </InvoiceProvider>
  );
}