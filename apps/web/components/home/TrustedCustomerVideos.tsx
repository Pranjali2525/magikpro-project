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

const extractGoogleDriveFileId = (rawUrl: string): string | null => {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();

    if (!host.includes('drive.google.com') && !host.includes('docs.google.com')) {
      return null;
    }

    const idFromQuery = parsed.searchParams.get('id');
    if (idFromQuery) {
      return idFromQuery;
    }

    const filePathMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    if (filePathMatch?.[1]) {
      return filePathMatch[1];
    }

    return null;
  } catch {
    return null;
  }
};

const getDriveStreamUrl = (url: string): string => {
  const fileId = extractGoogleDriveFileId(url);
  if (!fileId) {
    return url;
  }
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
};

const getDrivePreviewUrl = (url: string): string => {
  const fileId = extractGoogleDriveFileId(url);
  if (!fileId) {
    return '';
  }
  return `https://drive.google.com/file/d/${fileId}/preview`;
};

const isImageUrl = (url: string): boolean => {
  const trimmed = url.trim().toLowerCase();

  if (!trimmed) {
    return false;
  }

  if (trimmed.startsWith('data:image/')) {
    return true;
  }

  if (trimmed.startsWith('blob:') && trimmed.includes('image')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    const pathname = parsed.pathname.toLowerCase();
    return /\.(jpg|jpeg|png|webp|gif|bmp|svg|avif)$/i.test(pathname);
  } catch {
    return /\.(jpg|jpeg|png|webp|gif|bmp|svg|avif)(\?|#|$)/i.test(trimmed);
  }
};

export default function TrustedCustomerVideos({ brand }: TrustedCustomerVideosProps) {
  const brandTitle = brand === 'magikpro' ? 'MagikPro' : 'Nutri Native';
  const [stories, setStories] = useState<VideoItem[]>([]);
  const [startIndex, setStartIndex] = useState(0);
  const [driveFallbackByStory, setDriveFallbackByStory] = useState<Record<string, boolean>>({});
  const [mutedByStory, setMutedByStory] = useState<Record<string, boolean>>({});
  const [hoveredStoryId, setHoveredStoryId] = useState<string | null>(null);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');

    const updateViewport = () => {
      setIsMobileViewport(mediaQuery.matches);
    };

    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);

    return () => {
      mediaQuery.removeEventListener('change', updateViewport);
    };
  }, []);

  const visibleCount = isMobileViewport ? 1 : 5;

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
          setDriveFallbackByStory({});
          setMutedByStory({});
          setHoveredStoryId(null);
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
  }, [stories, startIndex, visibleCount]);

  const scrollVideos = (direction: 'left' | 'right') => {
    const total = stories.length;
    if (total === 0) {
      return;
    }

    setSlideDirection(direction);
    setTimeout(() => setSlideDirection(null), 500);

    if (direction === 'left') {
      setStartIndex((prev) => (prev - 1 + total) % total);
      return;
    }
    setStartIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="pt-0 pb-4 md:pb-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Product Videos & Feedback</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
              Product Videos and Real Customer Feedback
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Watch product-related videos and honest feedback shared by verified {brandTitle} customers.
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
                className="absolute left-0 sm:-left-3 top-1/2 z-20 h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 rounded-full border border-gray-300 bg-white/95 text-gray-700 shadow-sm hover:bg-white transition-all cursor-pointer"
              >
                {'<'}
              </button>

              <button
                type="button"
                aria-label="Scroll videos right"
                onClick={() => scrollVideos('right')}
                className="absolute right-0 sm:-right-3 top-1/2 z-20 h-8 w-8 sm:h-10 sm:w-10 -translate-y-1/2 rounded-full border border-gray-300 bg-white/95 text-gray-700 shadow-sm hover:bg-white transition-all cursor-pointer"
              >
                {'>'}
              </button>

              <div className={`grid grid-cols-1 gap-2 px-7 sm:gap-3 sm:px-9 sm:grid-cols-2 lg:grid-cols-5 transition-all duration-500 ${
                slideDirection === 'left' ? 'slide-left' : slideDirection === 'right' ? 'slide-right' : ''
              }`}>
                {visibleVideos.map((item, index) => {
                  const resolvedMediaType: 'video' | 'image' = isImageUrl(item.mediaUrl) ? 'image' : item.mediaType;
                  const isDriveVideo =
                    resolvedMediaType === 'video' && Boolean(extractGoogleDriveFileId(item.mediaUrl));
                  const useDriveFallback = isDriveVideo && driveFallbackByStory[item.id];
                  const isMuted = mutedByStory[item.id] ?? true;
                  const isDimmed = Boolean(hoveredStoryId && hoveredStoryId !== item.id);
                  const isHovered = hoveredStoryId === item.id;

                  return (
                  <article
                    key={item.id}
                    onMouseEnter={() => {
                      setHoveredStoryId(item.id);
                      if (resolvedMediaType === 'video' && !useDriveFallback) {
                        setMutedByStory((prev) => ({ ...prev, [item.id]: false }));
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredStoryId(null);
                      if (resolvedMediaType === 'video' && !useDriveFallback) {
                        setMutedByStory((prev) => ({ ...prev, [item.id]: true }));
                      }
                    }}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-950 shadow-sm transition-all duration-500 story-card cursor-pointer ${
                      isDimmed ? 'opacity-60 scale-95' : 'opacity-100'
                    } ${isHovered ? 'z-30 scale-110 sm:scale-115 shadow-lg' : ''}`}
                  >
                    <div className="relative aspect-9/16 w-full overflow-hidden bg-black">
                      {resolvedMediaType === 'video' ? (
                        useDriveFallback ? (
                          <iframe
                            className="block h-full w-full"
                            src={getDrivePreviewUrl(item.mediaUrl)}
                            title={`${item.customerName} story video`}
                            allow="autoplay; encrypted-media"
                            loading="lazy"
                            allowFullScreen
                          />
                        ) : (
                          <video
                            className="block h-full w-full object-contain object-center"
                            src={getDriveStreamUrl(item.mediaUrl)}
                            controls={isHovered}
                            preload="none"
                            autoPlay
                            loop
                            muted={isMuted}
                            playsInline
                            onDoubleClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();
                            }}
                            onPause={(event) => {
                              if (!event.currentTarget.ended) {
                                event.currentTarget.play().catch(() => undefined);
                              }
                            }}
                            onVolumeChange={(event) => {
                              const video = event.currentTarget;
                              setMutedByStory((prev) => ({ ...prev, [item.id]: video.muted }));
                            }}
                            onError={() => {
                              if (isDriveVideo) {
                                setDriveFallbackByStory((prev) => ({ ...prev, [item.id]: true }));
                              }
                            }}
                          />
                        )
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="block h-full w-full object-contain object-center"
                          src={item.mediaUrl}
                          alt={item.customerName}
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-2">
                        {/* <span
                          className="rounded-full px-2 py-1 text-[10px] font-semibold text-white"
                          style={{ backgroundColor: theme.primary }}
                        >
                          Trust
                        </span> */}
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[10px] font-semibold text-white">
                          <Play size={10} />
                          {resolvedMediaType === 'video' ? 'Video' : 'Image'}
                        </span>
                      </div>
                      {resolvedMediaType === 'video' && !useDriveFallback ? (
                        <button
                          type="button"
                          aria-pressed={!isMuted}
                          aria-label={isMuted ? 'Unmute story video' : 'Mute story video'}
                          className="absolute right-2 top-2 z-10 rounded-full bg-black/60 px-2 py-1 text-[10px] font-semibold text-white hover:bg-black/80"
                          onClick={() => {
                            setMutedByStory((prev) => ({ ...prev, [item.id]: !isMuted }));
                          }}
                        >
                          {isMuted ? 'Unmute' : 'Mute'}
                        </button>
                      ) : null}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/35 to-transparent p-3 text-white">
                        <p className="text-sm font-semibold">{item.customerName}</p>
                        <p className="text-[11px] text-white/80">{item.location}</p>
                        <p className="mt-1 text-[11px] leading-4 text-white/90">{item.quote}</p>
                      </div>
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
