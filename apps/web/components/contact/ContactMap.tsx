'use client';

import { motion } from 'framer-motion';
import { MapPin, Navigation, Leaf, TreeDeciduous } from 'lucide-react';

interface ContactMapProps {
  theme: any;
  isMagikPro: boolean;
  brand: string;
}

export default function ContactMap({ theme, isMagikPro, brand }: ContactMapProps) {
  const location = isMagikPro
    ? {
        name: 'MagikPro Nature HQ',
        address: '123 Wellness Avenue, Green Valley, Mumbai - 400001',
        embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.116099855!2d72.74109995!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!4v5',
        natureSpot: 'Green Valley Park'
      }
    : {
        name: 'NutriNative Nature Center',
        address: '456 Nature Park, Organic District, Bangalore - 560001',
        embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.88654007728!2d77.49085204999999!3d12.9539454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!4v5',
        natureSpot: 'Organic Farmers Market'
      };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-3">
          <Leaf size={14} className="text-green-600" />
          <span className="text-xs font-medium text-green-700">Visit Our Natural Space</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Come Experience Nature</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Visit our {isMagikPro ? 'headquarters' : 'nature center'} to experience our natural products in person. 
          We'd love to meet you and share our passion for healthy living!
        </p>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
        <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-2 bg-white rounded-lg">
              <MapPin size={20} className="text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{location.name}</h3>
              <p className="text-sm text-gray-600">{location.address}</p>
            </div>
            <div className="flex items-center gap-2">
              <TreeDeciduous size={16} className="text-green-500" />
              <span className="text-xs text-gray-500">Near {location.natureSpot}</span>
            </div>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(location.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg text-sm font-medium text-green-600 hover:bg-green-50 transition-colors"
            >
              <Navigation size={16} />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="aspect-[21/9] w-full">
          <iframe
            src={location.embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`${brand} location map`}
            className="w-full h-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { icon: '🌳', name: location.natureSpot, distance: '0.5 km', description: 'Green Space' },
          { icon: '🌿', name: 'Organic Market', distance: '1.2 km', description: 'Fresh Produce' },
          { icon: '🚇', name: 'Metro Station', distance: '0.8 km', description: 'Easy Access' },
          { icon: '🏪', name: 'Health Cafe', distance: '0.3 km', description: 'Organic Eats' },
        ].map((place, idx) => (
          <div key={idx} className="bg-gray-50 rounded-xl p-3 text-center hover:bg-green-50 transition-colors">
            <span className="text-xl mb-1 block">{place.icon}</span>
            <p className="text-xs font-medium text-gray-700">{place.name}</p>
            <p className="text-[10px] text-gray-400">{place.distance}</p>
            <p className="text-[10px] text-green-600 mt-1">{place.description}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}