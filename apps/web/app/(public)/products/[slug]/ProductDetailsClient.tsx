"use client";

import { Product } from "../../../../types/product";
import { useState } from "react";
import { useCartContext } from "../../../../lib/context/CartContext";
import { useAuth } from "../../../../lib/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Share2,
  Minus,
  Plus,
  Check,
  Truck,
  Shield,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

interface ProductDetailsClientProps {
  product: Product;
  relatedProducts: any[];
  theme: any;
  brand: string;
}

export default function ProductDetailsClient({
  product,
  relatedProducts,
  theme,
}: ProductDetailsClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { isAuthenticated } = useAuth();
  const [showLoginMessage, setShowLoginMessage] = useState(false);

  const { addToCart, isUpdating } = useCartContext();
  const [isAdding, setIsAdding] = useState(false);
  const [cartMessage, setCartMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const router = useRouter();
  const isMagikPro = theme.name === "magikpro";
  const primaryColor = theme.primary;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      setShowLoginMessage(true);
      setTimeout(() => setShowLoginMessage(false), 3000);
      setTimeout(() => {
        router.push("/login?callbackUrl=" + window.location.pathname);
      }, 1500);
      return;
    }

    setIsAdding(true);
    setCartMessage(null);

    const result = await addToCart(product.id, quantity);
    setIsAdding(false);

    if (result.success) {
      setCartMessage({ type: "success", text: "Added to cart successfully!" });
      setTimeout(() => setCartMessage(null), 3000);
    } else {
      setCartMessage({ type: "error", text: result.message });
    }
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="min-h-screen bg-white pt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6 group"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span>Back to Products</span>
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.images?.[selectedImage] || "/placeholder.jpg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? `border-${isMagikPro ? "blue" : "emerald"}-500`
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right - Info */}
          <div className="space-y-6">
            {/* Category */}
            {product.category && (
              <Link
                href={`/products/category/${product.category.slug}`}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                {product.category.name}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">
                ₹{product.price}
              </span>
              {product.stock > 0 ? (
                <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  In Stock
                </span>
              ) : (
                <span className="text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Short Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={decreaseQuantity}
                  className="p-2 hover:bg-gray-100 transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  className="p-2 hover:bg-gray-100 transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {cartMessage && (
              <div
                className={`mb-4 p-3 rounded-lg flex items-center space-x-2 ${
                  cartMessage.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {cartMessage.type === "success" ? (
                  <Check size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}
                <span className="text-sm">{cartMessage.text}</span>
              </div>
            )}

            {showLoginMessage && (
              <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-3 flex items-center space-x-2 animate-bounce">
                <AlertCircle size={18} className="text-orange-500" />
                <span className="text-sm text-gray-700">
                  Please login to add items to cart
                </span>
              </div>
            )}
            {/* Action Buttons */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isAdding || product.stock === 0}
                className={`flex-1 py-3 px-6 rounded-lg text-white font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 ${
                  product.stock === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : isMagikPro
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {isAdding ? (
                  <span>Adding...</span>
                ) : (
                  <>
                    <ShoppingCart size={18} />
                    <span>
                      {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </span>
                  </>
                )}
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Heart
                  size={20}
                  className={
                    isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                  }
                />
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <Truck className="mx-auto mb-2 text-gray-600" size={24} />
                <span className="text-xs text-gray-600">Free Shipping</span>
              </div>
              <div className="text-center">
                <Shield className="mx-auto mb-2 text-gray-600" size={24} />
                <span className="text-xs text-gray-600">Secure Payment</span>
              </div>
              <div className="text-center">
                <RefreshCw className="mx-auto mb-2 text-gray-600" size={24} />
                <span className="text-xs text-gray-600">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* You can add more sections here like Description, Reviews, etc. */}
      </div>
    </div>
  );
}
