export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  image: string;
  slug: string;
}

export interface Cart {
  id: string;
  userId: string;
  brand: string;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    cart: Cart;
  };
}

export interface AddToCartInput {
  productId: string;
  quantity: number;
}

export interface UpdateCartItemInput {
  quantity: number;
}