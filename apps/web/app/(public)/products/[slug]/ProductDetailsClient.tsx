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
  Droplets,
  Clock,
  Leaf,
  Activity,
  Sparkles,
  Utensils,
  HeartPulse,
  BookOpen,
  ShoppingBag,
  CircleHelp,
} from "lucide-react";
import ProductCard from "../../../../components/products/ProductCard";
import ProductReviewsSection from "../../../../components/products/ProductReviewsSection";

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
  brand,
}: ProductDetailsClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const lensSize = 120;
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { addToCart } = useCartContext();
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
  const reviewCount = Number(product.reviewCount || 0);
  const ratingValue = reviewCount > 0 ? Number(product.rating || 0).toFixed(1) : "4.5";

  const scrollToReviews = () => {
    const section = document.getElementById("product-reviews-section");
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const promptLoginAndRedirect = () => {
    setShowLoginMessage(true);
    setTimeout(() => setShowLoginMessage(false), 3000);
    setTimeout(() => {
      router.push("/login?callbackUrl=" + window.location.pathname);
    }, 1500);
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      promptLoginAndRedirect();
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

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      promptLoginAndRedirect();
      return;
    }

    if (availableStock === 0) {
      setCartMessage({ type: "error", text: "Product is out of stock" });
      return;
    }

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

  const handleWishlistClick = async () => {
    if (!isAuthenticated) {
      promptLoginAndRedirect();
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

  const handleImageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    setZoomPosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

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

  const trustPoints = [
    "Purity and Hygiene",
    "Top Quality Ingredients",
    "No Refined Sugar or Preservatives",
    "Fast Shipping and Support",
  ];

  const faqs =
    brand === "nutrinative"
      ? [
          {
            q: "Is this NutriNative product Jain-friendly?",
            a: "Yes, NutriNative products are made with clean ingredient principles. Please check the ingredient list on this page for product-specific confirmation.",
          },
          {
            q: "Can I use this in daily meals?",
            a: "Yes. Most NutriNative products are designed for everyday use in regular home meals and snacks.",
          },
          {
            q: "Is it too spicy for kids?",
            a: "Most variants are balanced for family use. Check product taste notes before ordering if you prefer mild spice levels.",
          },
          {
            q: "How should I store this product?",
            a: "Store in an airtight container in a cool and dry place to maintain freshness and taste.",
          },
          {
            q: "Can I use this while dieting?",
            a: "Yes, many customers include NutriNative products in a balanced diet because they are practical and nutrient-focused.",
          },
        ]
      : [
          {
            q: "Is there any added sugar or jaggery?",
            a: "Check the ingredients list on this page. Most formulas are designed for clean nutrition and avoid unnecessary additives.",
          },
          {
            q: "Can I drink this instead of coffee or tea?",
            a: "Yes, many customers use it as a daily alternative. It depends on your taste preference and routine.",
          },
          {
            q: "Can I use it with cold milk or water?",
            a: "Yes. It can be mixed in hot or cold milk, and many users also blend it in smoothies.",
          },
          {
            q: "Is this product suitable for daily use?",
            a: "It is made for regular wellness routines. Follow the suggested usage quantity for best results.",
          },
          {
            q: "Who can consume this product?",
            a: "It is generally used by teens, adults, and families. If you have medical conditions, consult your doctor first.",
          },
        ];

  return (
    <div className="min-h-screen bg-linear-to-b from-emerald-50/40 via-white to-white pt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span>Back to Products</span>
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Left - Images */}
          <div className="space-y-4">
            <div className="relative">
              <div
                className="aspect-square rounded-2xl overflow-hidden border border-emerald-100/70 bg-white shadow-[0_16px_40px_-28px_rgba(16,185,129,0.45)]"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleImageMouseMove}
              >
                <img
                  src={product.images?.[selectedImage] || "/placeholder.jpg"}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {isZoomed && (
                  <div
                    className="pointer-events-none absolute rounded-xl border border-gray-300 bg-white/30 shadow-sm"
                    style={{
                      width: lensSize,
                      height: lensSize,
                      left: `${zoomPosition.x}%`,
                      top: `${zoomPosition.y}%`,
                      transform: "translate(-50%, -50%)",
                      backdropFilter: "blur(2px)",
                    }}
                  />
                )}
              </div>

              {isZoomed && (
                <div
                  className="pointer-events-none absolute left-full top-0 ml-6 hidden h-[70%] w-[26rem] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg lg:block"
                  style={{
                    backgroundImage: `url(${product.images?.[selectedImage] || "/placeholder.jpg"})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "220%",
                    backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  }}
                />
              )}
            </div>
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    onMouseEnter={() => setSelectedImage(idx)}
                    onFocus={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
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
          <div className="space-y-6 rounded-3xl border border-emerald-100/60 bg-white/90 p-6 shadow-[0_18px_50px_-32px_rgba(15,118,110,0.4)]">
            {/* Category */}
            {product.category && (
              <Link
                href={`/products/category/${product.category.slug}`}
                className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-emerald-700 cursor-pointer hover:bg-emerald-100 transition-colors"
              >
                {product.category.name}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <Check size={12} className="text-emerald-600" />
                {availableStock > 0 ? "Ready to Ship" : "Limited Stock"}
              </span>
              <button
                type="button"
                onClick={scrollToReviews}
                className="inline-flex items-center gap-1 rounded-full border border-amber-200/70 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 cursor-pointer"
              >
                ★ {ratingValue}
                <span className="text-[10px] font-medium text-amber-700">Rating</span>
                <span className="text-[10px] text-amber-700">({reviewCount})</span>
              </button>
              {product.price > 499 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-sky-200/70 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                  <Truck size={12} className="text-sky-600" />
                  Free Shipping
                </span>
              )}
            </div>

            {/* Price & Stock */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Price</p>
                <div className="flex items-end gap-2">
                  {product.originalPrice && product.originalPrice !== product.price && (
                    <span className="text-2xl font-semibold text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{product.price}
                  </span>
                </div>
              </div>
              {availableStock > 0 ? (
                <div className="text-right">
                  <span className="text-sm text-green-600 bg-green-50 px-4 py-2 rounded-full font-medium animate-pulse">
                    {stockStatusText}
                  </span>
                </div>
              ) : (
                <div className="text-right">
                  <span className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-full font-medium animate-pulse">
                    {stockStatusText}
                  </span>
                </div>
              )}
            </div>

            {/* Short Description */}
            <div className="rounded-2xl border border-emerald-100/70 bg-emerald-50/60 p-4">
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="grid gap-2 rounded-2xl border border-emerald-100/70 bg-white/90 p-4 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2 rounded-xl border border-emerald-100/70 bg-white px-3 py-2">
                  <Check size={16} style={{ color: primaryColor }} />
                  <span className="text-sm text-gray-700">{point}</span>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between">
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center border border-emerald-200/70 rounded-lg bg-white">
                <button
                  onClick={decreaseQuantity}
                  className="p-2 hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  className="p-2 hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:space-x-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={isAdding || availableStock === 0}
                className={`flex-1 w-full rounded-xl py-3 px-6 text-white font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 cursor-pointer ${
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
                className={`flex-1 rounded-xl py-3 px-6 border font-semibold transition-all transform hover:scale-105 shadow-lg cursor-pointer ${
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
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer"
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
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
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
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          📱
                        </div>
                        <span className="text-xs">WhatsApp</span>
                      </button>

                      {/* Facebook */}
                      <button
                        onClick={() => shareVia("facebook")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          f
                        </div>
                        <span className="text-xs">Facebook</span>
                      </button>

                      {/* Twitter */}
                      <button
                        onClick={() => shareVia("twitter")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white text-xl mb-1">
                          𝕏
                        </div>
                        <span className="text-xs">Twitter</span>
                      </button>

                      {/* Email */}
                      <button
                        onClick={() => shareVia("email")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-white text-xl mb-1">
                          ✉️
                        </div>
                        <span className="text-xs">Email</span>
                      </button>

                      {/* Copy Link */}
                      <button
                        onClick={() => shareVia("copy")}
                        className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg col-start-2 cursor-pointer transition-colors"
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
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-100/70">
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
        <div className="mt-16 rounded-3xl border border-emerald-100/70 bg-white/90 p-6 shadow-[0_18px_45px_-32px_rgba(15,118,110,0.4)] sm:p-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab("description")}
              onMouseEnter={() => setActiveTab("description")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "description"
                  ? `bg-${isMagikPro ? "blue" : "emerald"}-600 text-white`
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              }`}
            >
              Description
            </button>
            {product.benefits && product.benefits.length > 0 && (
              <button
                onClick={() => setActiveTab("benefits")}
                onMouseEnter={() => setActiveTab("benefits")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "benefits"
                    ? `bg-${isMagikPro ? "blue" : "emerald"}-600 text-white`
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                Benefits
              </button>
            )}
            {product.ingredients && product.ingredients.length > 0 && (
              <button
                onClick={() => setActiveTab("ingredients")}
                onMouseEnter={() => setActiveTab("ingredients")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "ingredients"
                    ? `bg-${isMagikPro ? "blue" : "emerald"}-600 text-white`
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                Ingredients
              </button>
            )}
            {nutritionItems.length > 0 && (
              <button
                onClick={() => setActiveTab("nutrition")}
                onMouseEnter={() => setActiveTab("nutrition")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "nutrition"
                    ? `bg-${isMagikPro ? "blue" : "emerald"}-600 text-white`
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                Nutrition Facts
              </button>
            )}
            {product.usageInstructions && (
              <button
                onClick={() => setActiveTab("usage")}
                onMouseEnter={() => setActiveTab("usage")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  activeTab === "usage"
                    ? `bg-${isMagikPro ? "blue" : "emerald"}-600 text-white`
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                How to Use
              </button>
            )}
          </div>

          <div className="mt-6">
            {activeTab === "description" && (
              <div className="rounded-2xl border border-emerald-100/70 bg-emerald-50/60 p-5">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === "benefits" && product.benefits && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {product.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-2xl border border-emerald-100/70 bg-white p-4 shadow-sm"
                  >
                    <Check size={20} className="shrink-0 text-emerald-600" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "ingredients" && product.ingredients && (
              <div className="rounded-2xl border border-emerald-100/70 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">Ingredients List</h3>
                <ul className="mt-3 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
                  {product.ingredients.map((ingredient, index) => (
                    <li key={index} className="rounded-xl bg-emerald-50/70 px-3 py-2">
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "nutrition" && nutritionItems.length > 0 && (
              <div className="rounded-2xl border border-emerald-100/70 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">Nutrition Facts</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {nutritionItems.map((item, index) => (
                    <div key={index} className="rounded-xl border border-emerald-100/70 bg-emerald-50/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        {item.label}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-gray-900">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "usage" && product.usageInstructions && (
              <div className="rounded-2xl border border-emerald-100/70 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">How to Use</h3>
                <div className="mt-3 flex items-start gap-3 rounded-xl bg-emerald-50/60 p-4">
                  <Clock size={20} className="mt-1 shrink-0 text-emerald-600" />
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.usageInstructions}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="mb-2 inline-flex items-center gap-2 text-lg font-semibold text-gray-900">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Utensils size={14} />
              </span>
              Ingredients
            </h3>
            <p className="mb-3 text-sm text-gray-600">Curated blend for clean and practical nutrition.</p>
            {brand === "nutrinative" ? (
              <p className="text-sm text-gray-700">
                Groundnuts (Peanuts), Red Chilli Powder, Cumin Seeds, Rocksalt, Asafoetida.
              </p>
            ) : (
              <ul className="space-y-1.5 text-sm text-gray-700">
                {(product.ingredients || []).slice(0, 5).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Leaf size={14} className="mt-1 shrink-0 text-green-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="mb-2 inline-flex items-center gap-2 text-lg font-semibold text-gray-900">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-rose-700">
                <HeartPulse size={14} />
              </span>
              Health Benefits
            </h3>
            <p className="mb-3 text-sm text-gray-600">Simple benefits you can feel in your daily routine.</p>
            {brand === "nutrinative" ? (
              <ul className="space-y-1.5 text-sm text-gray-700">
                <li>🥜 Rich Plant Protein: Fuels muscles, promotes satiety.</li>
                <li>🌾 Dietary Fiber: Supports digestion and gut health.</li>
                <li>💚 Heart-Healthy Fats: Helps manage cholesterol naturally.</li>
                <li>🛡️ Natural Antioxidants: Fights oxidative stress and inflammation.</li>
              </ul>
            ) : (
              <ul className="space-y-1.5 text-sm text-gray-700">
                {(product.benefits || []).slice(0, 5).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Sparkles size={14} className="mt-1 shrink-0" style={{ color: primaryColor }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="mb-2 inline-flex items-center gap-2 text-lg font-semibold text-gray-900">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <BookOpen size={14} />
              </span>
              How to Use
            </h3>
            <p className="mb-3 text-sm text-gray-600">Quick steps for best taste and consistency.</p>
            {brand === "nutrinative" ? (
              <div className="space-y-3 text-sm leading-6 text-gray-700">
                <div className="rounded-xl bg-gray-50 p-3">
                  <p>1 roti / paratha / tortilla / Khakhra</p>
                  <p>2 tbsp Shenga chutney</p>
                  <p>Ghee or butter</p>
                  <p>Grated carrot/cucumber (optional)</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Instructions:</p>
                  <p>Apply ghee/butter on warm roti.</p>
                  <p>Sprinkle Shenga chutney generously.</p>
                  <p>Add optional veggies and roll.</p>
                  <p>Tasty, quick lunch box option for all ages!</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">How to enjoy it?</p>
                  <p>🥪 Spread It: On toast, sandwiches, or rotis for a protein-rich punch.</p>
                  <p>🥗 Sprinkle It: Over salads, grain bowls, or roasted veggies for nutty crunch.</p>
                  <p>🥣 Dip It: Blend with curd or yogurt or oil or ghee for a flavourful chutney dip.</p>
                  <p>🍚 Mix It: Stir into hot rice or millets for instant flavour boost.</p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-gray-50 p-3 text-sm leading-6 text-gray-700 whitespace-pre-line">
                {product.usageInstructions}
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16">
          <h2 className="mb-8 inline-flex items-center gap-3 text-2xl font-bold text-gray-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-700 ring-1 ring-sky-200">
              <ShoppingBag size={18} />
            </span>
            You May Also Like
          </h2>
          {relatedProducts && relatedProducts.length > 0 ? (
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
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/70 p-6 text-sm text-gray-600">
              More products from this brand are coming soon.
            </div>
          )}
        </div>

        <div className="mt-14 rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="inline-flex items-center gap-3 text-2xl font-bold text-gray-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-violet-700 ring-1 ring-violet-200">
              <CircleHelp size={18} />
            </span>
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-gray-600">Quick answers about usage, ingredients, and suitability.</p>

          <div className="mt-5 space-y-3">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={item.q} className="rounded-xl border border-gray-200 bg-gray-50/60">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer hover:bg-gray-100/60 transition-colors"
                  >
                    <span className="text-sm font-semibold text-gray-900">{item.q}</span>
                    {isOpen ? (
                      <Minus size={16} className="shrink-0 text-gray-500" />
                    ) : (
                      <Plus size={16} className="shrink-0 text-gray-500" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="border-t border-gray-200 px-4 py-3 text-sm leading-6 text-gray-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <ProductReviewsSection
          productId={product.id}
          brand={brand}
          initialRating={product.rating}
          initialReviewCount={product.reviewCount}
        />
      </div>
    </div>
  );
}
