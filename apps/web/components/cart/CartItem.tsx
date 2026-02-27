'use client';

import { CartItem } from '../../types/cart';
import Link from 'next/link';
import { Minus, Plus, Trash2, ImageOff } from 'lucide-react';
import { useState } from 'react';
import { useCartContext } from '../../lib/context/CartContext';
import { useDebounce } from '../../lib/hooks/useDebounce';
import { useEffect } from 'react';
import Image from 'next/image';

interface CartItemProps {
  item: CartItem;
  theme: any;
}

export default function CartItemComponent({ item, theme }: CartItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { updateQuantity, removeFromCart } = useCartContext();
  const isMagikPro = theme.name === 'magikpro';

  const [localQuantity, setLocalQuantity] = useState(item.quantity);
const debouncedQuantity = useDebounce(localQuantity, 500);


useEffect(() => {
  if (debouncedQuantity !== item.quantity) {
    updateQuantity(item.productId, debouncedQuantity);
  }
}, [debouncedQuantity]);


  const handleRemove = async () => {
    setIsDeleting(true);
    await removeFromCart(item.productId);
    setIsDeleting(false);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 border-b border-gray-200 last:border-0">
      {/* Product Image */}
      <Link href={`/products/${item.slug}`} className="shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-lg overflow-hidden">
          {item.image && !imageError ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageOff size={24} className="text-gray-400" />
            </div>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex-1">
        <Link href={`/products/${item.slug}`}>
          <h3 className="text-base font-semibold text-gray-900 hover:text-blue-600 transition-colors">
            {item.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1">Unit Price: ₹{item.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setLocalQuantity(q => Math.max(1, q - 1))}
          disabled={item.quantity <= 1}
          className="p-1.5 rounded-full border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Minus size={16} />
        </button>
        
        <span className="w-12 text-center font-medium">{localQuantity}</span>
        
        <button
         onClick={() => setLocalQuantity(q => q + 1)}
          className="p-1.5 rounded-full border border-gray-300 hover:bg-gray-100 transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Price & Remove */}
      <div className="flex items-center space-x-4">
        <span className="text-lg font-bold text-gray-900 min-w-20 text-right">
          ₹{item.price * item.quantity}
        </span>
        
        <button
          onClick={handleRemove}
          disabled={isDeleting}
          className="p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}