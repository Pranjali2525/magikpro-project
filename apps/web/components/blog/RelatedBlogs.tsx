'use client';

import { RelatedBlog } from '../../types/blog';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { formatDate } from '../../lib/utils/date';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface RelatedBlogsProps {
  blogs: RelatedBlog[];
  theme: any;
}

export default function RelatedBlogs({ blogs, theme }: RelatedBlogsProps) {
  if (!blogs || blogs.length === 0) return null;

  const getFallbackReadingTime = (title: string) => {
    const words = title.trim().split(/\s+/).length + 60;
    return Math.max(1, Math.ceil(words / 200));
  };

  return (
    <section className="py-16 bg-gray-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-3">
            Keep Reading
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Related <span style={{ color: theme.primary }}>Articles</span>
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="pb-12"
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Link href={`/blogs/${blog.slug}`} className="relative block aspect-video overflow-hidden">
                    {blog.featuredImage ? (
                      <img
                        src={blog.featuredImage}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div 
                        className="w-full h-full flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
                        }}
                      >
                        <span className="text-4xl font-bold opacity-25" style={{ color: theme.primary }}>
                          {blog.title.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700 shadow-sm">
                      Insights
                    </span>
                  </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
                    <div className="inline-flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span>{formatDate(blog.createdAt)}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5">
                      <Clock size={14} />
                      <span>{getFallbackReadingTime(blog.title)} min read</span>
                    </div>
                  </div>

                  <Link href={`/blogs/${blog.slug}`}>
                    <h3 className="mb-4 line-clamp-2 text-lg font-bold leading-tight text-gray-900 transition-colors group-hover:text-sky-700">
                      {blog.title}
                    </h3>
                  </Link>

                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                    style={{ color: theme.primary }}
                  >
                    <span>Read More</span>
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}