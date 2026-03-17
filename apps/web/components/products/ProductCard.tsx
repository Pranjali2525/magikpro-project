"use client";

import { ProductPreview } from "../../types/product";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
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
  const [baseImageLoaded, setBaseImageLoaded] = useState(false);
  const [hoverImageLoaded, setHoverImageLoaded] = useState(false);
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
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:border-gray-300 transition-colors duration-300 cursor-pointer will-change-transform transform-gpu"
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
          className="absolute top-3 left-3 z-20 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl hover:bg-white transition-all duration-300"
        >
          <Heart
            size={18}
            className={`transition-all duration-300 ${
              inWishlist ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </motion.button>

        {/* Discount Badge */}
        {discount && discount > 0 && (
          <div className="absolute top-3 left-14 z-10 bg-linear-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg shadow-lg">
            {discount}% OFF
          </div>
        )}

        {/* Add to Cart CTA - hover reveal on desktop, always visible on mobile */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          disabled={isAdding || product.stock <= 0}
          className={`absolute top-3 right-3 z-20 inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-sm transition-all duration-300
            ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-100 md:opacity-0 md:-translate-y-1'}
            ${product.stock <= 0
              ? 'bg-gray-400/95 text-white cursor-not-allowed'
              : isMagikPro
                ? 'bg-blue-600/95 text-white hover:bg-blue-700 cursor-pointer'
                : 'bg-emerald-600/95 text-white hover:bg-emerald-700 cursor-pointer'
            }`}
        >
          {isAdding ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <ShoppingCart size={14} />
              <span>Add</span>
            </>
          )}
        </motion.button>

        {/* Details CTA - static and always visible */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 text-white text-[11px] font-medium px-3 py-1.5 backdrop-blur-sm border border-white/20 shadow-lg">
            <svg
              className="w-3.5 h-3.5"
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
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                isHovered && hasValidHoverImage ? 'opacity-0' : baseImageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {hoverImage && (
              <img
                src={hoverImage}
                alt={`${product.name} hover`}
                onLoad={() => setHoverImageLoaded(true)}
                onError={() => setImageError(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  isHovered && hoverImageLoaded ? 'opacity-100' : 'opacity-0'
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
      <div className="p-3">
        {/* Category and Rating */}
        <div className="grid grid-cols-3 items-center gap-1 mb-1.5">
          <div className="justify-self-start min-w-0" onClick={(e) => e.stopPropagation()}>
            {product.category ? (
              <Link
                href={`/products/category/${product.category.slug}`}
                className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-wider"
              >
                {product.category.name}
              </Link>
            ) : null}
          </div>

          <div className="justify-self-center">
            {product.price > 499 && (
              <div className="inline-flex items-center gap-1 text-[11px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 whitespace-nowrap">
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                Free Shipping
              </div>
            )}
          </div>

          {/* Rating */}
          <div className="justify-self-end flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-100">
            <Star size={11} className="fill-yellow-400 text-yellow-400" />
            <span className="text-[11px] font-semibold text-gray-700">
              {ratingLabel}
            </span>
          </div>
        </div>

        {/* Product Name */}
        <h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-2 min-h-10">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            {originalPrice && originalPrice !== product.price && (
              <span className="mr-2 text-lg font-semibold text-gray-400 line-through">
                ₹{formatWholePrice(originalPrice)}
              </span>
            )}
            <span className="text-lg font-bold text-gray-900">
              ₹{formatWholePrice(product.price)}
            </span>
          </div>

          {/* Stock Status Dot */}
          <div className="flex items-center gap-1 shrink-0">
            <div className={`w-2 h-2 rounded-full ${
              product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'
            }`} />
            <span className="text-xs text-gray-500">
              {product.stock > 0 ? 'In Stock' : 'Out of stock'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}