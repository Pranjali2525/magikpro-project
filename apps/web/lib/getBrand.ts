// lib/getBrand.ts
import { headers } from "next/headers";

export async function getBrand() {
  const headerList = await headers();
  const brand = headerList.get("x-brand") || "magikpro";
  return {
    brand,
    displayBrand: brand.charAt(0).toUpperCase() + brand.slice(1)
  };
}