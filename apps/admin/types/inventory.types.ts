export interface Inventory {
  _id: string;
  name: string;
  description: string;
  sku: string;
  image: string;
  price: number;
  stock: number;
  gst: number;
  createdAt: string;
  updatedAt: string;
}