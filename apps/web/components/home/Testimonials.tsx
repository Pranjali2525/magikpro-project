'use client';

import { Testimonial } from '../../types/home';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
  theme: {
    primary: string;
  };
}

export default function Testimonials({ testimonials, theme }: TestimonialsProps) {
  // If no testimonials, show placeholder
  const displayTestimonials = testimonials.length ? testimonials : [
    {
      id: '1',
      name: 'Ananya Kulkarni',
      role: 'Verified Buyer',
      content: 'Amazing quality products! The customer service is excellent and delivery was super fast. Highly recommended!',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      id: '2',
      name: 'Rohit Mehta',
      role: 'Regular Customer',
      content: 'I have been using their products for months now. Consistent quality and great value for money.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?img=2'
    },
    {
      id: '3',
      name: 'Priya Sharma',
      role: 'Fitness Enthusiast',
      content: 'The protein powders are top-notch. Mixes well and tastes great. Definitely my go-to brand now!',
      rating: 4,
      avatar: 'https://i.pravatar.cc/150?img=3'
    }
  ];

  return (
    <section className="pt-10 md:pt-12 pb-16 md:pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our <span style={{ color: theme.primary }}>Customers Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real reviews from our satisfied customers
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 mb-4 italic">&ldquo;{testimonial.content}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}