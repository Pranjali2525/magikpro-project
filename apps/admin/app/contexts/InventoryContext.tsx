"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { inventoryService } from "@/services/inventory.service";
import { brandService } from "@/services/brand.service";

const InventoryContext = createContext<any>(null);

export const InventoryProvider = ({ children }: any) => {
  const [items, setItems] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const fetchInventory = async () => {
  setLoading(true);
  const res = await inventoryService.getAll(
    debouncedSearch,
    selectedBrand
  );
  setItems(res.items || []);
  setLoading(false);
};

  // debounce
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  // load brands
  useEffect(() => {
    const load = async () => {
      const res = await brandService.getBrands();
      setBrands(res.brand || []);
      if (res?.length) setSelectedBrand(res[0]._id);
    };
    load();
  }, []);

  // fetch inventory
 useEffect(() => {
  fetchInventory();
}, [debouncedSearch, selectedBrand]);

  return (
    <InventoryContext.Provider
      value={{
        items,
        brands,
        selectedBrand,
        setSelectedBrand,
        loading,
        search,
        setSearch,
        refreshInventory: fetchInventory
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => useContext(InventoryContext);