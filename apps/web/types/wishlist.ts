export interface WishlistItem {
  productId: string;
  addedAt: string;
  productSnapshot: {
    name: string;
    slug: string;
    price: number;
    image: string;
    inStock: boolean;
  };
}

export interface Wishlist {
  id: string;
  userId: string;
  brand: string;
  items: WishlistItem[];
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}

export interface WishlistResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    wishlist: Wishlist;
  };
}

export interface WishlistStatusResponse {
  status: 'success' | 'error';
  data?: {
    isInWishlist: boolean;
  };
  message?: string;
}