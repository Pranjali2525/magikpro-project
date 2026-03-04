"use client";

import { ProductPreview } from "../../types/product";
import Link from "next/link";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartContext } from "../../lib/context/CartContext";
import { useWishlistContext } from "../../lib/context/WishlistContext";
import { useAuth } from "../../lib/context/AuthContext";
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: ProductPreview;
  index: number;
  theme: any;
}

export default function ProductCard({
  product,
  index,
  theme,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlistContext();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const { addToCart } = useCartContext();
  const { isAuthenticated } = useAuth();
  const [isAdding, setIsAdding] = useState(false);

  const router = useRouter();
  const isMagikPro = theme.name === "magikpro";
  const primaryColor = theme.primary;
  const secondaryColor = theme.secondary;

  // Get discount percentage (if you have original price)
  const discount = (product as any).originalPrice 
    ? Math.round((((product as any).originalPrice - product.price) / (product as any).originalPrice) * 100)
    : null;

  const handleCardClick = (e: React.MouseEvent) => {
    if (!(e.target as HTMLElement).closest("button") && 
        !(e.target as HTMLElement).closest("a")) {
      router.push(`/products/${product.slug}`);
    }
  };

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please login to add to wishlist", {
        icon: '🔐',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
      setTimeout(() => router.push("/login?callbackUrl=/products"), 1500);
      return;
    }

    setIsWishlistLoading(true);
    if (inWishlist) {
      await removeFromWishlist(product.id);
      toast.success("Removed from wishlist", {
        icon: '💔',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
    } else {
      await addToWishlist(product.id, {
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images?.[0],
        inStock: product.stock > 0,
      });
      toast.success("Added to wishlist", {
        icon: '❤️',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
    }
    setIsWishlistLoading(false);
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error("Please login to add to cart", {
        icon: '🔐',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
      setTimeout(() => router.push("/login?callbackUrl=/products"), 1500);
      return;
    }

    if (product.stock <= 0) {
      toast.error("Out of stock", {
        icon: '😞',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
      return;
    }

    setIsAdding(true);
    const result = await addToCart(product.id, 1);
    setIsAdding(false);

    if (result.success) {
      toast.success("Added to cart!", {
        icon: '🛒',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/products/${product.slug}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:border-gray-300 transition-all duration-300 hover:shadow-2xl hover:shadow-gray-200/50 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      style={{
        boxShadow: isHovered ? `0 20px 30px -10px ${primaryColor}30` : '0 4px 6px -1px rgb(0 0 0 / 0.05)',
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-linear-to-br from-gray-50 to-gray-100">
        {/* Discount Badge */}
        {discount && discount > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-linear-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg shadow-lg">
            {discount}% OFF
          </div>
        )}

        {/* Out of Stock Overlay */}
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center">
            <span className="bg-red-500 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleWishlistClick}
          disabled={isWishlistLoading}
          className="absolute top-3 right-3 z-20 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Heart
            size={18}
            className={`transition-all duration-300 ${
              inWishlist ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </motion.button>

        {/* Product Image */}
        {product.images && product.images.length > 0 && !imageError ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
            )}
            <img
              src={product.images[0]}
              alt={product.name}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 rounded-full flex items-center justify-center"
                style={{ background: `${primaryColor}15` }}>
                <span className="text-2xl font-bold" style={{ color: primaryColor }}>
                  {product.name.charAt(0)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Quick Action Buttons - Always Visible on Mobile, Appear on Hover for Desktop */}
        <div className={`absolute bottom-2 left-3 right-3 flex gap-2 transition-all duration-300 z-20
          ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-100 md:opacity-0 md:translate-y-1'}`}
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAddToCart}
            disabled={isAdding || product.stock <= 0}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg
              ${product.stock <= 0 
                ? 'bg-gray-400 cursor-not-allowed' 
                : isMagikPro
                  ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                  : 'bg-emerald-600 hover:bg-emerald-700 cursor-pointer'
              } text-white transition-all`}
          >
            {isAdding ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <ShoppingCart size={16} />
                <span className="hidden sm:inline">Add</span>
              </>
            )}
          </motion.button>
          
          
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category and Rating */}
        <div className="flex items-center justify-between mb-2">
          {product.category && (
            <div onClick={(e) => e.stopPropagation()}>
              <Link
                href={`/products/category/${product.category.slug}`}
                className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-wider"
              >
                {product.category.name}
              </Link>
            </div>
          )}
          
          {/* Rating */}
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-gray-700">
              {(product as any).rating || "4.5"}
            </span>
          </div>
        </div>

        {/* Product Name */}
        <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2 min-h-12">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">
              ₹{product.price}
            </span>
            {(product as any).originalPrice && (product as any).originalPrice > product.price && (
              <span className="ml-2 text-sm text-gray-400 line-through">
                ₹{(product as any).originalPrice}
              </span>
            )}
          </div>
          
          {/* Stock Status Dot */}
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${
              product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'
            }`} />
            <span className="text-xs text-gray-500">
              {product.stock > 0 ? 'In Stock' : 'Out'}
            </span>
          </div>
        </div>

        {/* Free Shipping Badge */}
        {product.price > 499 && (
          <div className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
            Free Shipping
          </div>
        )}
      </div>
    </motion.div>
  );
}