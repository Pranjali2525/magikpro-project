"use client";

import { ProductPreview } from "../../types/product";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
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
  const [baseImageLoaded, setBaseImageLoaded] = useState(false);
  const [hoverImageLoaded, setHoverImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Reset image states when product changes
  useEffect(() => {
    setBaseImageLoaded(false);
    setHoverImageLoaded(false);
    setImageError(false);
  }, [product.id]);

  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlistContext();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const { addToCart } = useCartContext();
  const { isAuthenticated } = useAuth();
  const [isAdding, setIsAdding] = useState(false);

  const router = useRouter();
  const isMagikPro = theme.name === "magikpro";
  const primaryColor = theme.primary;
  const formatWholePrice = (value: number) => Math.round(Number(value));
  const originalPrice = product.originalPrice;
  const reviewCount = Number(product.reviewCount || 0);
  const parsedRating = Number(product.rating);
  const ratingLabel =
    reviewCount > 0 && Number.isFinite(parsedRating)
      ? parsedRating.toFixed(1)
      : "4.5";
  const hoverImagePosition = Number(product.hoverImageIndex);
  const hoverIndex = Number.isInteger(hoverImagePosition) && hoverImagePosition >= 1
    ? hoverImagePosition - 1
    : null;
  const hasValidHoverImage =
    hoverIndex !== null &&
    hoverIndex >= 0 &&
    hoverIndex < (product.images?.length || 0) &&
    !!product.images?.[hoverIndex];
  const baseImage = product.images?.[0];
  const hoverImage = hasValidHoverImage ? product.images[hoverIndex as number] : null;

  // Get discount percentage (if you have original price)
  const discount = originalPrice
    ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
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
      setIsAdded(true);
      toast.success("Added to cart!", {
        icon: '🛒',
        duration: 2000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
        },
      });
      // Reset "Added" state after 2 seconds
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isHovered ? 1.02 : 1,
        boxShadow: isHovered
          ? `0 26px 38px -12px ${primaryColor}35`
          : "0 6px 10px -3px rgb(0 0 0 / 0.08)",
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{
        opacity: { duration: 0.35, delay: index * 0.05, ease: "easeOut" },
        y: { type: "spring", stiffness: 220, damping: 24, mass: 0.75 },
        scale: { type: "spring", stiffness: 220, damping: 24, mass: 0.75 },
        boxShadow: { duration: 0.28, ease: "easeInOut" },
      }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-300 hover:border-gray-400 transition-colors duration-300 cursor-pointer will-change-transform transform-gpu"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      style={{ transformOrigin: "center center" }}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-linear-to-br from-gray-50 to-gray-100">
        {/* Wishlist Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleWishlistClick}
          disabled={isWishlistLoading}
          className="absolute top-2 left-2 z-20 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl hover:bg-white transition-all duration-300"
        >
          <Heart
            size={16}
            className={`transition-all duration-300 ${
              inWishlist ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </motion.button>

        {/* Discount Badge */}
        {discount && discount > 0 && (
          <div className="absolute top-2 left-11 z-10 bg-linear-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-lg">
            {discount}% OFF
          </div>
        )}

        {/* Stock Status - moved to top right */}
        <motion.div 
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute top-2 right-2 z-20 flex items-center gap-0.5 bg-white/90 backdrop-blur-sm rounded-full px-1.5 py-0.5 shadow-lg"
        >
          <div className={`w-1 h-1 rounded-full ${
            product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'
          }`} />
          <span className="text-[9px] font-medium text-gray-700">
            {product.stock > 0 ? 'In Stock' : 'Out of stock'}
          </span>
        </motion.div>

        {/* Details CTA - static and always visible */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/65 text-white text-[10px] font-medium px-2.5 py-1 backdrop-blur-sm border border-white/20 shadow-lg">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M21 14v7H3V3h7" />
            </svg>
            <span>View Product</span>
          </span>
        </div>

        {/* Product Image */}
        {product.images && product.images.length > 0 && !imageError ? (
          <>
            {!baseImageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
            )}
            <img
              src={baseImage}
              alt={product.name}
              onLoad={() => setBaseImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                isHovered && hasValidHoverImage ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {hoverImage && (
              <img
                src={hoverImage}
                alt={`${product.name} hover`}
                onLoad={() => setHoverImageLoaded(true)}
                onError={() => setImageError(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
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

      </div>

      {/* Content */}
      <div className="p-2.5 flex flex-col h-auto min-h-24">
        {/* Category and Rating */}
        <div className="grid grid-cols-3 items-center gap-1.5 mb-1.5">
          {/* Left: Category OR Free Shipping */}
          <div className="justify-self-start min-w-0" onClick={(e) => e.stopPropagation()}>
            {product.price > 499 ? (
              <div className="inline-flex items-center gap-1 text-[11px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 whitespace-nowrap">
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                Free Shipping
              </div>
            ) : product.category ? (
              <Link
                href={`/products/category/${product.category.slug}`}
                className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-wider"
              >
                {product.category.name}
              </Link>
            ) : null}
          </div>

          {/* Center: Empty now that free shipping moved to left */}
          <div className="justify-self-center">
            {/* Placeholder - can be used for future content */}
          </div>

          {/* Rating */}
          <div className="justify-self-end flex items-center gap-1.5">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => {
                const rating = parseFloat(ratingLabel);
                const isFull = star <= Math.floor(rating);
                const isHalf = star === Math.ceil(rating) && rating % 1 !== 0;
                return (
                  <div key={star} className="relative">
                    <Star size={14} className="text-gray-300" />
                    {isFull && (
                      <Star size={14} className="absolute inset-0 fill-yellow-400 text-yellow-400" />
                    )}
                    {isHalf && (
                      <div className="absolute inset-0 overflow-hidden w-1/2">
                        <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <span className="text-sm font-normal text-gray-700 ml-1">
              {ratingLabel}
            </span>
          </div>
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-normal text-gray-900 mb-1 line-clamp-2">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="flex items-end justify-between gap-1 mt-auto">
          <div className="min-w-0">
            {originalPrice && originalPrice !== product.price && (
              <span className="mr-1 text-sm font-semibold text-gray-400 line-through">
                ₹{formatWholePrice(originalPrice)}
              </span>
            )}
            <span className="text-base font-bold text-gray-900">
              ₹{formatWholePrice(product.price)}
            </span>
          </div>

          {/* Add to Cart Button - moved to price section */}
          <motion.button
            whileHover={{ 
              scale: 1.08,
              boxShadow: "0 8px 16px rgba(22, 163, 74, 0.4)"
            }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            onClick={handleAddToCart}
            disabled={isAdding || product.stock <= 0}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold shadow-md transition-all duration-300 border border-opacity-30 shrink-0
              ${product.stock <= 0
                ? 'bg-gray-400 text-white cursor-not-allowed border-gray-500'
                : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-xl border-green-700 hover:border-green-800 active:shadow-green-600/50'
              }`}
          >
            {isAdding ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-3 h-3 border-2 border-white border-t-transparent rounded-full"
              />
            ) : isAdded ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-1"
              >
                <motion.svg
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </motion.svg>
                <span>Added</span>
              </motion.div>
            ) : (
              <motion.div
                className="flex items-center gap-1"
                initial={{ opacity: 1 }}
              >
                <motion.div
                  whileHover={{ rotate: -20, scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ShoppingCart size={14} />
                </motion.div>
                <span>Add to Cart</span>
              </motion.div>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}