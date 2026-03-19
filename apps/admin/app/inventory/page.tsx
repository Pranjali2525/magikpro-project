"use client";

import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";

import { InventoryProvider, useInventory } from "../contexts/InventoryContext";
import InventoryTabs from "@/components/inventory/InventoryTabs";
import InventoryTable from "@/components/inventory/InventoryTable";
import { inventoryService } from "@/services/inventory.service";

import AddInventoryModal from "@/components/inventory/AddInventoryModal";
import StockModal from "@/components/inventory/StockModal";

import { useState } from "react";
import { PackagePlus, Search } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";

function InventoryContent() {
  const {
    items,
    brands,
    selectedBrand,
    setSelectedBrand,
    loading,
    search,
    setSearch,
    refreshInventory
  } = useInventory();

  const [modalOpen, setModalOpen] = useState(false);
  const [stockModal, setStockModal] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = async (data: any) => {
    try {
      if (selected) {
        await inventoryService.update(selected._id, data);
      } else {
        await inventoryService.create(data);
      }

      // modal close
      setModalOpen(false);
      setSelected(null);
      refreshInventory();

    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      const res = await inventoryService.delete(deleteId);

      if (res?.success) {
        refreshInventory();
      }

    } catch (err) {
      console.error(err);
    }

    setDeleteId(null);
  };
  const cancelDelete = () => {
    setDeleteId(null);
  };


  return (
    <Layout>
      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Inventory</h1>
            <p className="text-sm text-gray-600">
              Manage inventory for MagikPro & Nutrinative
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            <PackagePlus size={16} />
            Add Inventory
          </button>
        </div>

        {/* TABS */}
        <InventoryTabs
          brands={brands}
          selectedBrand={selectedBrand}
          onSelect={setSelectedBrand}
        />

        {/* SEARCH */}
        <div className="relative w-1/3">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search inventory..."
            className="w-full border pl-10 py-2 rounded-lg"
          />
        </div>

        {/* COUNT */}
        <p className="text-sm text-gray-500">
          {items.length} items found
        </p>

        {/* TABLE */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <InventoryTable
            items={items}
            onEdit={(item: any) => {
              setSelected(item);
              setModalOpen(true);
            }}
            onDelete={handleDeleteClick}
            onStock={(item: any) => {
              setSelected(item);
              setStockModal(true);
            }}
          />
        )}

        {/* MODALS */}
        <AddInventoryModal
          isOpen={modalOpen}
          onClose={() => {

            setModalOpen(false);
            setSelected(null);
          }}
          onDelete={handleDeleteClick}
          editData={selected}
          onSave={handleSave}
        />

        <ConfirmDialog
          isOpen={!!deleteId}
          title="Delete Inventory"
          message="Are you sure you want to delete this item?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />

        <StockModal
          isOpen={stockModal}
          onClose={() => setStockModal(false)}
        />

      </div>
    </Layout>
  );
}

export default function InventoryPage() {
  return (
    <ProtectedRoute>
      <InventoryProvider>
        <InventoryContent />
      </InventoryProvider>
    </ProtectedRoute>
  );
}