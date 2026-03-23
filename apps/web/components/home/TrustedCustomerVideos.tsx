'use client';

import { useEffect, useMemo, useState } from 'react';
import { Play } from 'lucide-react';

interface TrustedCustomerVideosProps {
  theme: {
    primary: string;
  };
  brand: string;
}

interface VideoItem {
  id: string;
  customerName: string;
  location: string;
  quote: string;
  mediaUrl: string;
  mediaType: 'video' | 'image';
}

interface TrustedStoriesResponse {
  status: 'success' | 'error';
  data?: Array<{
    id: string;
    customerName: string;
    location?: string;
    quote?: string;
    mediaUrl: string;
    mediaType: 'video' | 'image';
  }>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type VideoSource = {
  mode: 'video' | 'iframe';
  src: string;
  provider: 'direct' | 'google-drive' | 'youtube' | 'unknown';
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

const isLikelyDirectVideoUrl = (url: string): boolean => {
  const value = url.trim().toLowerCase();
  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/.test(value);
};

const getVideoSource = (url: string): VideoSource => {
  const drivePreview = getGoogleDrivePreviewUrl(url);
  if (drivePreview) {
    return { mode: 'iframe', src: drivePreview, provider: 'google-drive' };
  }

  const youtubeEmbed = getYouTubeEmbedUrl(url);
  if (youtubeEmbed) {
    return { mode: 'iframe', src: youtubeEmbed, provider: 'youtube' };
  }

  if (isLikelyDirectVideoUrl(url)) {
    return { mode: 'video', src: url, provider: 'direct' };
  }

  return { mode: 'video', src: url, provider: 'unknown' };
};

export default function TrustedCustomerVideos({ theme, brand }: TrustedCustomerVideosProps) {
  const brandTitle = brand === 'magikpro' ? 'MagikPro' : 'Nutri Native';
  const [stories, setStories] = useState<VideoItem[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});
  const visibleCount = 3;

  useEffect(() => {
    let isMounted = true;

    const loadStories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/public/trusted-stories?brand=${brand}`, {
          cache: 'no-store',
        });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as TrustedStoriesResponse;
        if (!isMounted || data?.status !== 'success' || !Array.isArray(data?.data)) {
          return;
        }

        if (data.data.length > 0) {
          const normalizedStories: VideoItem[] = data.data.map((item, index: number) => {
            const normalizedType: 'video' | 'image' = item.mediaType === 'image' ? 'image' : 'video';

            return {
              id: String(item.id || index),
              customerName: String(item.customerName || 'Customer'),
              location: String(item.location || ''),
              quote: String(item.quote || ''),
              mediaUrl: String(item.mediaUrl || ''),
              mediaType: normalizedType,
            };
          });
          setStories(normalizedStories.filter((item) => Boolean(item.mediaUrl)));
        }
      } catch {
        setStories([]);
      }
    };

    loadStories();

    return () => {
      isMounted = false;
    };
  }, [brand]);

  const visibleVideos = useMemo(() => {
    const total = stories.length;
    if (total === 0) {
      return [];
    }

    return Array.from({ length: Math.min(visibleCount, total) }, (_, index) => {
      const loopedIndex = (startIndex + index) % total;
      return stories[loopedIndex];
    }).filter((item): item is VideoItem => Boolean(item));
  }, [stories, startIndex]);

  const scrollVideos = (direction: 'left' | 'right') => {
    const total = stories.length;
    if (total === 0) {
      return;
    }

    if (direction === 'left') {
      setStartIndex((prev) => (prev - 1 + total) % total);
      return;
    }
    setStartIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Trusted Customer Reviews</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900">
              See Our Trusted  Customers Reviews
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Watch short real-life experiences shared by verified {brandTitle} customers.
            </p>
          </div>

        </div>

        <div className="relative rounded-3xl border-y border-gray-200 bg-gray-50 p-3 sm:p-4">
          {stories.length > 0 ? (
            <>
              <button
                type="button"
                aria-label="Scroll videos left"
                onClick={() => scrollVideos('left')}
                className="absolute left-1 top-1/2 z-20 h-10 w-10 -translate-y-1/2 rounded-full border border-gray-300 bg-white/95 text-gray-700 shadow-sm hover:bg-white"
              >
                {'<'}
              </button>

              <button
                type="button"
                aria-label="Scroll videos right"
                onClick={() => scrollVideos('right')}
                className="absolute right-1 top-1/2 z-20 h-10 w-10 -translate-y-1/2 rounded-full border border-gray-300 bg-white/95 text-gray-700 shadow-sm hover:bg-white"
              >
                {'>'}
              </button>

              <div className="grid grid-cols-1 gap-4 px-9 sm:grid-cols-2 lg:grid-cols-3">
                {visibleVideos.map((item) => {
                  const source = item.mediaType === 'video' ? getVideoSource(item.mediaUrl) : null;
                  const hasPlaybackError = Boolean(videoErrors[item.id]);

                  return (
                    <article
                      key={`${item.id}-${startIndex}`}
                      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-black">
                        {item.mediaType === 'video' ? (
                          source?.mode === 'iframe' ? (
                            <iframe
                              className="h-full w-full"
                              src={source.src}
                              title={`Customer story from ${item.customerName}`}
                              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          ) : hasPlaybackError ? (
                            <div className="flex h-full w-full items-center justify-center bg-black px-3 text-center text-xs text-white/90">
                              Video could not be played. Use MP4/WebM or a Google Drive/YouTube public link.
                            </div>
                          ) : (
                            <video
                              className="h-full w-full object-contain"
                              src={source?.src || item.mediaUrl}
                              controls
                              preload="metadata"
                              playsInline
                              onError={() =>
                                setVideoErrors((prev) => ({
                                  ...prev,
                                  [item.id]: true,
                                }))
                              }
                            />
                          )
                        ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="h-full w-full object-contain"
                          src={item.mediaUrl}
                          alt={item.customerName}
                        />
                      )}
                    </div>

                      <div className="space-y-1 p-3">
                        <div className="flex items-center justify-between">
                          <span
                            className="rounded-full px-2 py-1 text-[10px] font-semibold text-white"
                            style={{ backgroundColor: theme.primary }}
                          >
                            Trusted
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-gray-900 px-2 py-1 text-[10px] font-semibold text-white">
                            <Play size={10} />
                            {item.mediaType === 'video' ? 'Video' : 'Image'}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900">{item.customerName}</p>
                        <p className="text-[11px] text-gray-500">{item.location || '-'}</p>
                        <p className="text-[11px] leading-4 text-gray-600">{item.quote || '-'}</p>
                      </div>
                  </article>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="px-4 py-8 text-center text-sm text-gray-600">
              No stories available right now.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
