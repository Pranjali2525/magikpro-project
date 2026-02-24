'use client';

import { Brand } from '../../types/brand';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

interface ContactCTAProps {
  brand: Brand;
}

export default function ContactCTA({ brand }: ContactCTAProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Contact info */}
            <div>
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
              
              <div className="space-y-4">
                {brand.email && (
                  <div className="flex items-center space-x-3">
                    <Mail size={20} style={{ color: (brand as any).primaryColor }} />
                    <span className="text-gray-700">{brand.email}</span>
                  </div>
                )}
                
                {brand.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone size={20} style={{ color: (brand as any).secondaryColor }} />
                    <span className="text-gray-700">{brand.phone}</span>
                  </div>
                )}
                
                {brand.address && (
                  <div className="flex items-center space-x-3">
                    <MapPin size={20} style={{ color: (brand as any).primaryColor }} />
                    <span className="text-gray-700">{brand.address}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right side - CTA button */}
            <div className="text-center lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${brand.primaryColor} 0%, ${brand.secondaryColor} 100%)`,
                }}
              >
                <span>Contact Us</span>
                <ArrowRight size={20} />
              </Link>
              <p className="text-sm text-gray-500 mt-4">
                We typically reply within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}