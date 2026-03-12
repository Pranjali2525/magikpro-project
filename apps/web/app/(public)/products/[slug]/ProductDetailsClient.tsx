"use client";

import { Product } from "../../../../types/product";
import { useState } from "react";
import { useCartContext } from "../../../../lib/context/CartContext";
import { useAuth } from "../../../../lib/context/AuthContext";
import { useWishlistContext } from "../../../../lib/context/WishlistContext";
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
  Package,
  Droplets,
  Award,
  Clock,
  Star,
  Leaf,
  Activity,
  Sparkles,
} from "lucide-react";
import ProductCard from "../../../../components/products/ProductCard";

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
  const { isInWishlist, addToWishlist, removeFromWishlist } =
    useWishlistContext();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "description" | "ingredients" | "nutrition" | "usage" | "benefits"
  >("description");
  const { isAuthenticated } = useAuth();
  const [showLoginMessage, setShowLoginMessage] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const [showShareDialog, setShowShareDialog] = useState(false);

  const { addToCart, isUpdating } = useCartContext();
  const [isAdding, setIsAdding] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);
  const [cartMessage, setCartMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const router = useRouter();
  const isMagikPro = theme.name === "magikpro";
  const primaryColor = theme.primary;
  const availableStock = Math.max(0, Number(product.stock) || 0);
  const stockStatusText =
    availableStock > 0
      ? `In Stock (${availableStock} available)`
      : "Out of Stock";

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

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      setShowLoginMessage(true);
      setTimeout(() => setShowLoginMessage(false), 3000);
      setTimeout(() => {
        router.push("/login?callbackUrl=" + window.location.pathname);
      }, 1500);
      return;
    }

    if (availableStock === 0) {
      setCartMessage({ type: "error", text: "Product is out of stock" });
      return;
    }

    const addAndGoToCart = async () => {
      setIsBuyingNow(true);
      setCartMessage(null);

      const result = await addToCart(product.id, quantity);

      if (result.success) {
        router.push("/cart");
      } else {
        setCartMessage({ type: "error", text: result.message });
      }

      setIsBuyingNow(false);
    };

    addAndGoToCart();
  };

  const handleWishlistClick = async () => {
    if (!isAuthenticated) {
      setShowLoginMessage(true);
      setTimeout(() => setShowLoginMessage(false), 3000);
      setTimeout(() => {
        router.push("/login?callbackUrl=" + window.location.pathname);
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
        inStock: availableStock > 0,
      });
    }

    setIsWishlistLoading(false);
  };

  const handleShare = () => {
    setShowShareDialog(true);
  };

  const shareVia = (platform: string) => {
    const productUrl = window.location.href;
    const productTitle = product.name;

    let shareUrl = "";

    switch (platform) {
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(productTitle + " - " + productUrl)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(productTitle)}&url=${encodeURIComponent(productUrl)}`;
        break;
      case "email":
        shareUrl = `mailto:?subject=${encodeURIComponent(productTitle)}&body=${encodeURIComponent("Check this out: " + productUrl)}`;
        break;
      case "copy":
        navigator.clipboard.writeText(productUrl);
        setShowShareDialog(false);
        alert("Link copied!");
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank");
    }
    setShowShareDialog(false);
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Format nutrition data
  const nutritionItems = product.nutrition
    ? [
        {
          label: "Calories",
          value: product.nutrition.calories,
          icon: Activity,
        },
        { label: "Protein", value: product.nutrition.protein, icon: Sparkles },
        { label: "Fat", value: product.nutrition.fat, icon: Droplets },
        { label: "Carbs", value: product.nutrition.carbs, icon: Leaf },
      ].filter((item) => item.value)
    : [];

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
                    onMouseEnter={() => setSelectedImage(idx)}
                    onFocus={() => setSelectedImage(idx)}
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
                className="inline-block text-sm text-gray-500 hover:text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
              >
                {product.category.name}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Price & Stock */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Price</p>
                <span className="text-3xl font-bold text-gray-900">
                  ₹{product.price}
                </span>
              </div>
              {availableStock > 0 ? (
                <div className="text-right">
                  <span className="text-sm text-green-600 bg-green-50 px-4 py-2 rounded-full font-medium">
                    {stockStatusText}
                  </span>
                </div>
              ) : (
                <div className="text-right">
                  <span className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-full font-medium">
                    {stockStatusText}
                  </span>
                </div>
              )}
            </div>

            {/* Short Description */}
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between">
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

            {/* Action Buttons */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isAdding || availableStock === 0}
                className={`flex-1 py-3 px-6 rounded-lg text-white font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 ${
                  availableStock === 0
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
                      {availableStock === 0 ? "Out of Stock" : "Add to Cart"}
                    </span>
                  </>
                )}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={isBuyingNow || availableStock === 0}
                className={`flex-1 py-3 px-6 rounded-lg border font-semibold transition-all transform hover:scale-105 shadow-lg ${
                  availableStock === 0
                    ? "border-gray-300 text-gray-400 cursor-not-allowed"
                    : isMagikPro
                    ? "border-blue-600 text-blue-600 hover:bg-blue-50"
                    : "border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                }`}
              >
                {isBuyingNow ? "Processing..." : "Buy Now"}
              </button>
              <button
                onClick={handleWishlistClick}
                disabled={isWishlistLoading}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <Heart
                  size={20}
                  className={
                    inWishlist ? "fill-red-500 text-red-500" : "text-gray-600"
                  }
                />
              </button>
              <button
                onClick={handleShare}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Share2 size={20} className="text-gray-600" />
              </button>

              {/* Share Dialog */}
              {showShareDialog && (
                <>
                  {/* Backdrop */}
                  <div
                    className="fixed inset-0 bg-black/20 z-50"
                    onClick={() => setShowShareDialog(false)}
                  />

                  {/* Dialog */}
                  <div className="fixed left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-6 z-50 w-72">
                    <h3 className="text-lg font-semibold mb-4">
                      Share this product
                    </h3>

                    <div className="grid grid-cols-3 gap-4">
                      {/* WhatsApp */}
                      <button
                        onClick={() => shareVia("whatsapp")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          📱
                        </div>
                        <span className="text-xs">WhatsApp</span>
                      </button>

                      {/* Facebook */}
                      <button
                        onClick={() => shareVia("facebook")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          f
                        </div>
                        <span className="text-xs">Facebook</span>
                      </button>

                      {/* Twitter */}
                      <button
                        onClick={() => shareVia("twitter")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white text-xl mb-1">
                          𝕏
                        </div>
                        <span className="text-xs">Twitter</span>
                      </button>

                      {/* Email */}
                      <button
                        onClick={() => shareVia("email")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          ✉️
                        </div>
                        <span className="text-xs">Email</span>
                      </button>

                      {/* Copy Link */}
                      <button
                        onClick={() => shareVia("copy")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg col-start-2"
                      >
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          🔗
                        </div>
                        <span className="text-xs">Copy Link</span>
                      </button>
                    </div>

                    {/* Close button */}
                    <button
                      onClick={() => setShowShareDialog(false)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                </>
              )}
            </div>

            {cartMessage && (
              <div
                className={`p-3 rounded-lg flex items-center space-x-2 ${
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

        {/* Product Details Tabs */}
        <div className="mt-16">
          {/* Tab Headers */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab("description")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "description"
                    ? `border-${isMagikPro ? "blue" : "emerald"}-500 text-${isMagikPro ? "blue" : "emerald"}-600`
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Description
              </button>
              {product.benefits && product.benefits.length > 0 && (
                <button
                  onClick={() => setActiveTab("benefits")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "benefits"
                      ? `border-${isMagikPro ? "blue" : "emerald"}-500 text-${isMagikPro ? "blue" : "emerald"}-600`
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Benefits
                </button>
              )}
              {product.ingredients && product.ingredients.length > 0 && (
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "ingredients"
                      ? `border-${isMagikPro ? "blue" : "emerald"}-500 text-${isMagikPro ? "blue" : "emerald"}-600`
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Ingredients
                </button>
              )}
              {nutritionItems.length > 0 && (
                <button
                  onClick={() => setActiveTab("nutrition")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "nutrition"
                      ? `border-${isMagikPro ? "blue" : "emerald"}-500 text-${isMagikPro ? "blue" : "emerald"}-600`
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Nutrition Facts
                </button>
              )}
              {product.usageInstructions && (
                <button
                  onClick={() => setActiveTab("usage")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "usage"
                      ? `border-${isMagikPro ? "blue" : "emerald"}-500 text-${isMagikPro ? "blue" : "emerald"}-600`
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  How to Use
                </button>
              )}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="py-6">
            {activeTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === "benefits" && product.benefits && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg"
                  >
                    <Check
                      size={20}
                      className="text-green-500 shrink-0 mt-0.5"
                    />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "ingredients" && product.ingredients && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Ingredients List</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {product.ingredients.map((ingredient, index) => (
                      <li key={index}>{ingredient}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "nutrition" && nutritionItems.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Nutrition Facts</h3>
                <div className="bg-gray-50 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Nutrient
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {nutritionItems.map((item, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {item.label}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">
                            {item.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "usage" && product.usageInstructions && (
              <div>
                <h3 className="text-lg font-semibold mb-4">How to Use</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Clock size={20} className="text-blue-500 shrink-0 mt-1" />
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {product.usageInstructions}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((related, index) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  index={index}
                  theme={theme}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
