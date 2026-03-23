"use client";

import { useEffect, useMemo, useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { brandService } from "@/services/brand.service";
import { trustedStoryService } from "@/services/trustedStory.service";
import { Brand } from "@/types/brand.types";
import { TrustedStory, TrustedStoryFormData } from "@/types/trustedStory.types";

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

const extractGoogleDriveFileId = (url: string): string | null => {
  const value = url.trim();
  if (!value) return null;

  const filePathMatch = value.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (filePathMatch?.[1]) return filePathMatch[1];

  const queryMatch = value.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (queryMatch?.[1]) return queryMatch[1];

  return null;
};

const getGoogleDrivePreviewUrl = (url: string): string | null => {
  const id = extractGoogleDriveFileId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
};

const extractYouTubeVideoId = (url: string): string | null => {
  const value = url.trim();
  if (!value) return null;

  const shortMatch = value.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (shortMatch?.[1]) return shortMatch[1];

  const watchMatch = value.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (watchMatch?.[1]) return watchMatch[1];

  const embedMatch = value.match(/youtube\.com\/(embed|shorts)\/([a-zA-Z0-9_-]{6,})/);
  if (embedMatch?.[2]) return embedMatch[2];

  return null;
};

const getYouTubeEmbedUrl = (url: string): string | null => {
  const id = extractYouTubeVideoId(url);
  if (!id) return null;
  return `https://www.youtube.com/embed/${id}`;
};

const getEmbeddableVideoUrl = (url: string): string | null => {
  return getGoogleDrivePreviewUrl(url) || getYouTubeEmbedUrl(url);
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
      setError("Upload media file or provide a media URL");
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

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Stories</h1>
            <p className="mt-1 text-sm text-gray-600">
              Add customer story media. You can upload a file or provide a media URL.
            </p>
          </div>
          <button
            type="button"
            onClick={openCreateModal}
            disabled={!selectedBrand}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add Story
          </button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => {
            const isActive = selectedBrand?._id === brand._id;
            return (
              <button
                key={brand._id}
                type="button"
                onClick={() => {
                  setSelectedBrand(brand);
                  setForm((prev) => ({ ...prev, brandId: brand._id }));
                }}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-blue-400"
                }`}
              >
                {brand.name}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white">
          {loading ? (
            <div className="p-6 text-sm text-gray-600">Loading trusted stories...</div>
          ) : stories.length === 0 ? (
            <div className="p-6 text-sm text-gray-600">No trusted stories found for this brand.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Media</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Customer</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Type</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Order</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {stories.map((story) => (
                    <tr key={story._id}>
                      <td className="px-4 py-3">
                        <div className="w-48 overflow-hidden rounded-lg border bg-black">
                          {story.mediaType === "video" ? (
                            (() => {
                              const embeddableUrl = getEmbeddableVideoUrl(story.mediaUrl);
                              if (embeddableUrl) {
                                return (
                                  <iframe
                                    src={embeddableUrl}
                                    className="aspect-video w-full"
                                    title={`Story preview ${story.customerName}`}
                                    allow="autoplay; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                  />
                                );
                              }

                              return (
                                <video src={story.mediaUrl} className="aspect-video w-full object-contain" preload="metadata" controls />
                              );
                            })()
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={story.mediaUrl} alt={story.customerName} className="aspect-video w-full object-contain" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{story.customerName}</p>
                        <p className="text-xs text-gray-500">{story.location || "-"}</p>
                      </td>
                      <td className="px-4 py-3 capitalize text-gray-700">{story.mediaType}</td>
                      <td className="px-4 py-3 text-gray-700">{story.displayOrder}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-medium ${
                            story.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {story.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(story)}
                            className="rounded border border-gray-300 px-3 py-1 text-xs text-gray-700 hover:bg-gray-50"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(story._id)}
                            className="rounded border border-red-300 px-3 py-1 text-xs text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-gray-800">
              {editingStory ? "Edit Story" : "Add Story"}
            </h2>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Brand</label>
                  <select
                    value={form.brandId}
                    onChange={(event) => setForm((prev) => ({ ...prev, brandId: event.target.value }))}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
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
                  <label className="mb-1 block text-sm font-medium text-gray-700">Media Type</label>
                  <select
                    value={form.mediaType}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, mediaType: event.target.value as "video" | "image" }))
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  >
                    <option value="video">Video</option>
                    <option value="image">Image (JPG/PNG)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Customer Name</label>
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={(event) => setForm((prev) => ({ ...prev, customerName: event.target.value }))}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Quote</label>
                <textarea
                  rows={2}
                  value={form.quote}
                  onChange={(event) => setForm((prev) => ({ ...prev, quote: event.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Upload From Device</label>
                  <input
                    type="file"
                    accept={form.mediaType === "video" ? "video/*" : "image/jpeg,image/jpg,image/png,image/webp"}
                    onChange={(event) => {
                      const selectedFile = event.target.files?.[0] || null;
                      setFile(selectedFile);
                    }}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  />
                  <p className="mt-1 text-xs text-gray-500">Optional. You can also use media URL.</p>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Or Media URL</label>
                  <input
                    type="url"
                    value={form.mediaUrl}
                    onChange={(event) => setForm((prev) => ({ ...prev, mediaUrl: event.target.value }))}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                    placeholder={
                      form.mediaType === "video"
                        ? "https://example.com/story.mp4"
                        : "https://example.com/story-image.webp"
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Display Order</label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder ?? 0}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, displayOrder: Number(event.target.value) || 0 }))
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2"
                  />
                </div>
                <label className="mt-6 inline-flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={Boolean(form.active)}
                    onChange={(event) => setForm((prev) => ({ ...prev, active: event.target.checked }))}
                  />
                  Active on website
                </label>
              </div>

              {previewUrl && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">Preview</label>
                  <div className="w-full max-w-2xl overflow-hidden rounded-lg border bg-black">
                    {form.mediaType === "video" ? (
                      (() => {
                        const embeddableUrl = getEmbeddableVideoUrl(previewUrl);
                        if (embeddableUrl) {
                          return (
                            <iframe
                              src={embeddableUrl}
                              className="aspect-video w-full"
                              title="Preview"
                              allow="autoplay; encrypted-media; picture-in-picture"
                              allowFullScreen
                            />
                          );
                        }

                        return <video src={previewUrl} controls className="aspect-video w-full object-contain" />;
                      })()
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={previewUrl} alt="Preview" className="aspect-video w-full object-contain" />
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={resetModal}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingStory ? "Update Story" : "Create Story"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
