"use client";

import { ProductPreview } from "../../types/product";
import Link from "next/link";
import { AlertCircle, Check, Heart, ShoppingCart, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartContext } from "../../lib/context/CartContext";
import { useWishlistContext } from "../../lib/context/WishlistContext";
import { useAuth } from "../../lib/context/AuthContext";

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
  const [showLoginMessage, setShowLoginMessage] = useState(false);

  const { isInWishlist, addToWishlist, removeFromWishlist } =
    useWishlistContext();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);

  const inWishlist = isInWishlist(product.id);

  const { addToCart, isUpdating } = useCartContext();
  const { isAuthenticated } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const router = useRouter();
  const isMagikPro = theme.name === "magikpro";

  const handleCardClick = (e: React.MouseEvent) => {
    if (!(e.target as HTMLElement).closest("button")) {
      router.push(`/products/${product.slug}`);
    }
  };

  const handleWishlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      setShowLoginMessage(true);
      setTimeout(() => setShowLoginMessage(false), 3000);
      setTimeout(() => {
        router.push("/login?callbackUrl=/products");
      }, 1500);
      return;
    }

    setIsWishlistLoading(true);

    if (inWishlist) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product.id, {
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images?.[0],
        inStock: product.stock > 0,
      });
    }

    setIsWishlistLoading(false);
  };

  const handleQuickAddClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      setShowLoginMessage(true);
      // Hide message after 3 seconds
      setTimeout(() => setShowLoginMessage(false), 3000);

      // Redirect to login page after a short delay
      setTimeout(() => {
        router.push("/login?callbackUrl=/products");
      }, 1500);
      return;
    }

    setIsAdding(true);
    const result = await addToCart(product.id, 1);
    setIsAdding(false);

    if (result.success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Login Message Toast */}
      <AnimatePresence>
        {showLoginMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="absolute top-2 left-0 right-0 mx-auto w-64 z-30 bg-white rounded-lg shadow-lg border border-gray-200 p-2 flex items-center space-x-2"
          >
            <AlertCircle size={16} className="text-orange-500" />
            <span className="text-xs text-gray-700">
              Please login to add items
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist Button */}
      <button
        onClick={handleWishlistClick}
        disabled={isWishlistLoading}
        className="absolute top-4 right-4 z-20 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all"
      >
        <Heart
          size={18}
          className={`transition-colors ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-600"}`}
        />
      </button>

      {/* Image Container */}
      <div className="block overflow-hidden aspect-square">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
            }}
          >
            <span
              className="text-4xl font-bold opacity-20"
              style={{ color: theme.primary }}
            >
              {product.name.charAt(0)}
            </span>
          </div>
        )}

        {/* Quick Add Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-x-0 bottom-0 p-4 bg-linear-to-t from-black/60 to-transparent"
        >
          <button
            onClick={handleQuickAddClick}
            disabled={isAdding}
            className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all transform hover:scale-105 ${
              isMagikPro
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            } text-white shadow-lg flex items-center justify-center space-x-2`}
          >
            {isAdding ? (
              <span>Adding...</span>
            ) : showSuccess ? (
              <>
                <Check size={16} />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        {product.category && (
          <div onClick={(e) => e.stopPropagation()} className="inline-block">
            <Link
              href={`/products/category/${product.category.slug}`}
              className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
            >
              {product.category.name}
            </Link>
          </div>
        )}

        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-2 hover:text-blue-600 transition-colors min-h-12">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={
                i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
              }
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">(0)</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ₹{product.price}
          </span>

          {/* Stock Status */}
          {product.stock > 0 ? (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
