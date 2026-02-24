'use client';

import { ShoppingBag, Heart, Clock, Star } from 'lucide-react';

interface ActivitySummaryProps {
  theme: any;
}

export default function ActivitySummary({ theme }: ActivitySummaryProps) {
  const isMagikPro = theme.name === 'magikpro';
  const brandColor = isMagikPro ? 'blue' : 'emerald';

  const stats = [
    { label: 'Total Orders', value: '12', icon: ShoppingBag, color: 'blue' },
    { label: 'Wishlist', value: '8', icon: Heart, color: 'red' },
    { label: 'Reviews', value: '5', icon: Star, color: 'yellow' },
    { label: 'Pending', value: '2', icon: Clock, color: 'orange' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Summary</h3>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`text-${stat.color}-500`} size={20} />
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}