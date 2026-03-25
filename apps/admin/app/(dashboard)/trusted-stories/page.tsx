"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { brandService } from "@/services/brand.service";
import { trustedStoryService } from "@/services/trustedStory.service";
import { Brand } from "@/types/brand.types";
import { TrustedStory, TrustedStoryFormData } from "@/types/trustedStory.types";
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Play, 
  Image as ImageIcon, 
  X, 
  Loader2, 
  Quote, 
  MapPin,
  MoreVertical,
  GripVertical,
  Upload
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const initialForm: TrustedStoryFormData = {
  brandId: "",
  customerName: "",
  location: "",
  quote: "",
  mediaType: "video",
  displayOrder: 0,
  active: true,
  mediaUrl: "",
};

function TrustedStoriesContent() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [stories, setStories] = useState<TrustedStory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<TrustedStory | null>(null);
  const [form, setForm] = useState<TrustedStoryFormData>(initialForm);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);

  const previewUrl = useMemo(() => {
    if (file) {
      return URL.createObjectURL(file);
    }
    return form.mediaUrl || "";
  }, [file, form.mediaUrl]);

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand?._id) {
      fetchStories(selectedBrand._id);
    }
  }, [selectedBrand]);

  useEffect(() => {
    return () => {
      if (file && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [file, previewUrl]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        const allBrands: Brand[] = response.brands || [];
        setBrands(allBrands);
        if (allBrands.length > 0) {
          setSelectedBrand(allBrands[0]);
          setForm((prev) => ({ ...prev, brandId: allBrands[0]._id }));
        }
      } else {
        setError(response.message || "Failed to fetch brands");
      }
    } catch (fetchError) {
      console.error(fetchError);
      setError("Failed to fetch brands");
    }
  };

  const fetchStories = async (brandId: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await trustedStoryService.getStories(brandId);
      if (response.status === "success") {
        setStories(response.data || []);
      } else {
        setError(response.message || "Failed to fetch trusted stories");
      }
    } catch (fetchError) {
      console.error(fetchError);
      setError(fetchError instanceof Error ? fetchError.message : "Failed to fetch trusted stories");
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingStory(null);
    setFile(null);
    setForm({ ...initialForm, brandId: selectedBrand?._id || "", mediaType: "video" });
    setIsModalOpen(true);
  };

  const openEditModal = (story: TrustedStory) => {
    setEditingStory(story);
    setFile(null);
    setForm({
      brandId: typeof story.brandId === "string" ? story.brandId : story.brandId._id,
      customerName: story.customerName,
      location: story.location || "",
      quote: story.quote || "",
      mediaType: story.mediaType,
      displayOrder: story.displayOrder,
      active: story.active,
      mediaUrl: story.mediaUrl,
    });
    setIsModalOpen(true);
  };

  const resetModal = () => {
    setIsModalOpen(false);
    setEditingStory(null);
    setFile(null);
    setForm(initialForm);
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.brandId || !form.customerName.trim()) {
      setError("Brand and customer name are required");
      return;
    }

    if (!file && !form.mediaUrl?.trim()) {
      setError("Upload media or provide a media URL");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload = trustedStoryService.buildPayload(form, file);
      const response = editingStory
        ? await trustedStoryService.updateStory(editingStory._id, payload)
        : await trustedStoryService.createStory(payload);

      if (response.status === "success") {
        resetModal();
        if (selectedBrand?._id) {
          await fetchStories(selectedBrand._id);
        }
      } else {
        setError(response.message || "Failed to save trusted story");
      }
    } catch (saveError) {
      console.error(saveError);
      setError(saveError instanceof Error ? saveError.message : "Failed to save trusted story");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const shouldDelete = window.confirm("Delete this trusted customer story?");
    if (!shouldDelete) {
      return;
    }

    try {
      const response = await trustedStoryService.deleteStory(id);
      if (response.status === "success" && selectedBrand?._id) {
        await fetchStories(selectedBrand._id);
      } else {
        setError(response.message || "Failed to delete trusted story");
      }
    } catch (deleteError) {
      console.error(deleteError);
      setError(deleteError instanceof Error ? deleteError.message : "Failed to delete trusted story");
    }
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // Optional: Set custom drag image or leave default
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === index) return;

    const newStories = [...stories];
    const draggedItem = newStories[draggedItemIndex];
    newStories.splice(draggedItemIndex, 1);
    newStories.splice(index, 0, draggedItem);

    setStories(newStories);
    setDraggedItemIndex(index);
  };

  const handleDragEnd = async () => {
    setDraggedItemIndex(null);
    
    // Update displayOrder for all items locally
    const updatedStories = stories.map((s, i) => ({ ...s, displayOrder: i }));
    setStories(updatedStories);

    // Attempt to persist changes
    // Filter for changed orders to minimize requests
    // Note: In a production app, use a bulk update endpoint
    try {
      updatedStories.forEach((story) => {
        const payload = trustedStoryService.buildPayload({
          ...story,
          brandId: typeof story.brandId === 'string' ? story.brandId : story.brandId._id
        } as TrustedStoryFormData, null);
        trustedStoryService.updateStory(story._id, payload).catch(console.error);
      });
    } catch (err) {
      console.error("Failed to save order", err);
    }
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-(--spacing(20)))] space-y-8 p-1 sm:p-2">
        {/* Header Section */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold tracking-tight text-slate-900"
            >
              Trusted Stories
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-2 text-slate-500 max-w-2xl"
            >
              Showcase authentic customer experiences to build trust. manage video and image testimonials for your brands.
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openCreateModal}
            disabled={!selectedBrand}
            className="group flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 hover:shadow-violet-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
            Add Story
          </motion.button>
        </div>

        {/* Error Alert */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: "auto" }}
            className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600 flex items-center gap-3"
          >
            <div className="h-2 w-2 rounded-full bg-red-500" />
            {error}
          </motion.div>
        )}

        {/* Brand Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide mask-fade-right">
          {brands.map((brand) => {
            const isActive = selectedBrand?._id === brand._id;
            return (
              <button
                key={brand._id}
                onClick={() => {
                  setSelectedBrand(brand);
                  setForm((prev) => ({ ...prev, brandId: brand._id }));
                }}
                className={`relative shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 shadow-sm border border-slate-200/60"
                }`}
              >
                {brand.name}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-full ring-2 ring-slate-900/5"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="relative min-h-100">
          {loading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
              <p>Loading stories...</p>
            </div>
          ) : stories.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-24 text-center"
            >
              <div className="rounded-full bg-white p-4 shadow-sm ring-1 ring-slate-100 mb-4">
                <Quote className="h-8 w-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">No stories yet</h3>
              <p className="mt-1 text-slate-500 max-w-sm mx-auto">
                Start building trust by adding your first customer story for this brand.
              </p>
              <button
                onClick={openCreateModal}
                disabled={!selectedBrand}
                className="mt-6 text-sm font-medium text-violet-600 hover:text-violet-700"
              >
                + Create new story
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {stories.map((story, index) => (
                  <motion.div
                    key={story._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition-all ${
                      draggedItemIndex === index ? 'opacity-50 ring-2 ring-violet-500 z-50' : 'hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/40 hover:ring-slate-200'
                    }`}
                    draggable
                    onDragStart={(e) => handleDragStart(e as any, index)}
                    onDragOver={(e) => handleDragOver(e as any, index)}
                    onDragEnd={handleDragEnd}
                  >
                    {/* Media Preview */}
                    <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-900">
                      {story.mediaType === "video" ? (
                        <video src={story.mediaUrl} className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" preload="metadata" muted />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={story.mediaUrl} alt={story.customerName} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      )}
                      
                      {/* Drag Handle */}
                      <div className="absolute right-3 top-3 cursor-grab active:cursor-grabbing p-1.5 rounded-full bg-black/20 text-white/80 hover:bg-black/40 hover:text-white backdrop-blur-md transition-colors z-20">
                        <GripVertical className="h-4 w-4" />
                      </div>

                      {/* Type Badge */}
                      <div className="absolute left-3 bottom-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                         <span className="flex items-center gap-1.5">
                           {story.mediaType === "video" ? <Play className="h-3 w-3 fill-current" /> : <ImageIcon className="h-3 w-3" />}
                           {story.mediaType === "video" ? "Video" : "Image"}
                         </span>
                      </div>

                      {/* Status Badge */}
                      <div className="absolute left-3 top-3">
                        <span
                          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md ${
                            story.active 
                              ? "bg-emerald-500/20 text-emerald-50 border border-emerald-500/30" 
                              : "bg-slate-500/40 text-slate-100 border border-slate-500/30"
                          }`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${story.active ? "bg-emerald-400" : "bg-slate-400"}`} />
                          {story.active ? "Active" : "Inactive"}
                        </span>
                      </div>

                      {/* Hover Actions Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
                          <button
                            onClick={() => openEditModal(story)}
                          className="rounded-full bg-white p-2.5 text-slate-900 shadow-lg transition-transform hover:scale-110 active:scale-95"
                          title="Edit"
                          >
                          <Edit2 className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(story._id)}
                          className="rounded-full bg-white p-2.5 text-red-600 shadow-lg transition-transform hover:scale-110 active:scale-95"
                          title="Delete"
                          >
                          <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-5">
                       <div className="mb-3">
                          <h3 className="font-semibold text-slate-900 line-clamp-1">{story.customerName}</h3>
                          <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                             <MapPin className="h-3 w-3" />
                             <span className="truncate">{story.location || "Unknown Location"}</span>
                          </div>
                       </div>
                       
                       {story.quote && (
                         <div className="relative mt-auto rounded-lg bg-slate-50 p-3">
                           <Quote className="absolute -left-1.5 -top-1.5 h-4 w-4 text-slate-300 fill-current" />
                           <p className="text-xs italic text-slate-600 line-clamp-3 leading-relaxed">
                             &quot;{story.quote}&quot;
                           </p>
                         </div>
                       )}
                       
                       <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400">
                          <span>Order: {story.displayOrder}</span>
                          <span className="font-medium text-slate-500">
                             {brands.find(b => b._id === (typeof story.brandId === 'string' ? story.brandId : story.brandId._id))?.name}
                          </span>
                       </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetModal}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl no-scrollbar"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/80 px-6 py-4 backdrop-blur-md">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {editingStory ? "Edit Story" : "New Story"}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {editingStory ? "Update existing customer story" : "Add a new customer success story"}
                  </p>
                </div>
                <button onClick={resetModal} className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Brand Assignment</label>
                  <select
                    value={form.brandId}
                    onChange={(event) => setForm((prev) => ({ ...prev, brandId: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    required
                  >
                    <option value="">Select Brand</option>
                    {brands.map((brand) => (
                      <option key={brand._id} value={brand._id}>
                        {brand.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Content Type</label>
                  <select
                    value={form.mediaType}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, mediaType: event.target.value as "video" | "image" }))
                    }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  >
                    <option value="video">Video</option>
                    <option value="image">Image (JPG/PNG)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Customer Name</label>
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={(event) => setForm((prev) => ({ ...prev, customerName: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-400"
                      placeholder="e.g. Sarah Johnson"
                    required
                  />
                </div>
                <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-400"
                      placeholder="e.g. New York, USA"
                  />
                </div>
              </div>

              <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">Customer Quote</label>
                <textarea
                    rows={3}
                  value={form.quote}
                  onChange={(event) => setForm((prev) => ({ ...prev, quote: event.target.value }))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-400 resize-none"
                    placeholder="What did the customer say about the product?"
                />
              </div>

                {/* Media Upload Section */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                  <label className="mb-3 block text-sm font-semibold text-slate-700">Media Asset</label>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-violet-500 hover:bg-violet-50 cursor-pointer"
                      >
                        <div className="rounded-full bg-slate-100 p-3 text-slate-500">
                          <Upload className="h-6 w-6" />
                        </div>
                        <div className="text-xs">
                          <span className="font-semibold text-violet-600">Click to upload</span> or drag and drop
                        </div>
                        <p className="text-[10px] text-slate-400">
                          {form.mediaType === "video" ? "MP4, WebM (Max 50MB)" : "JPG, PNG, WebP (Max 5MB)"}
                        </p>
                  <input
                          ref={fileInputRef}
                    type="file"
                    accept={form.mediaType === "video" ? "video/*" : "image/jpeg,image/jpg,image/png,image/webp"}
                    onChange={(event) => {
                      const selectedFile = event.target.files?.[0] || null;
                      setFile(selectedFile);
                    }}
                          className="hidden"
                  />
                      </div>
                </div>
                    
                    <div className="flex flex-col justify-between">
                <div>
                        <p className="mb-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Or External URL</p>
                  <input
                    type="url"
                    value={form.mediaUrl}
                    onChange={(event) => setForm((prev) => ({ ...prev, mediaUrl: event.target.value }))}
                          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-400"
                    placeholder="https://example.com/story.mp4"
                  />
                </div>
                      {file && (
                         <div className="mt-2 flex items-center gap-2 rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-sm text-violet-700">
                            <span className="truncate flex-1 font-medium">{file.name}</span>
                            <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }} className="text-violet-400 hover:text-violet-700"><X className="h-4 w-4" /></button>
                         </div>
                      )}
                    </div>
              </div>
                </div>

              {previewUrl && (
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-inner">
                    <div className="relative aspect-video w-full">
                      {form.mediaType === "video" ? (
                        <video src={previewUrl} controls className="h-full w-full object-contain" />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={previewUrl} alt="Preview" className="h-full w-full object-contain" />
                      )}
                    </div>
                    <div className="bg-slate-900 px-4 py-2 text-xs text-slate-400 flex justify-between">
                       <span>Preview Mode</span>
                       <span>{form.mediaType === 'video' ? 'Video Asset' : 'Image Asset'}</span>
                    </div>
                  </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-6">
                     <div className="flex flex-col">
                        <label className="text-sm font-semibold text-slate-700">Order</label>
                        <input
                          type="number"
                          min={0}
                          value={form.displayOrder ?? 0}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, displayOrder: Number(event.target.value) || 0 }))
                          }
                          className="mt-1 w-20 rounded-lg border border-slate-200 px-2 py-1 text-sm outline-none focus:border-violet-500"
                        />
                     </div>

                     <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative">
                  <input
                    type="checkbox"
                          className="peer sr-only"
                    checked={Boolean(form.active)}
                    onChange={(event) => setForm((prev) => ({ ...prev, active: event.target.checked }))}
                  />
                        <div className="h-6 w-11 rounded-full bg-slate-200 after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
                      </div>
                      <span className="text-sm font-medium text-slate-700 group-hover:text-violet-700 transition-colors">Visible on site</span>
                </label>
              </div>

                <div className="flex gap-3">
                <button
                  type="button"
                  onClick={resetModal}
                    className="rounded-xl px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                    className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 hover:shadow-violet-300 disabled:opacity-70"
                >
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    {saving ? "Saving..." : editingStory ? "Save Changes" : "Create Story"}
                </button>
                </div>
              </div>
            </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default function TrustedStoriesPage() {
  return (
    <ProtectedRoute>
      <TrustedStoriesContent />
    </ProtectedRoute>
  );
}
