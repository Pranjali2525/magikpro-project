'use client';

import { ShoppingBag, Heart, Clock, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { wishlistApi } from '../../../../lib/api/wishlist';
import { useOrders } from '../../../../lib/hooks/useOrders';

interface ActivitySummaryProps {
  theme: any;
}

export default function ActivitySummary({ theme }: ActivitySummaryProps) {

  const [wishlistCount, setWishlistCount] = useState(0);
  const brand = theme?.name || 'magikpro';

  const { stats: orderStats } = useOrders(1);

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const res = await wishlistApi.getWishlist(brand);
        setWishlistCount(res.data?.wishlist?.totalItems || 0);
      } catch (err) {
        console.error(err);
      }
    };

    loadWishlist();


  }, [brand]);

  const stats = [
    {
      label: 'Total Orders',
      value: orderStats?.total?.toString() || '0',
      icon: ShoppingBag,
      bg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      valueColor: 'text-blue-700',
    },
    {
      label: 'Wishlist',
      value: wishlistCount,
      icon: Heart,
      bg: 'bg-rose-50',
      iconColor: 'text-rose-500',
      valueColor: 'text-rose-700',
    },
    {
      label: 'Reviews',
      value: '0',
      icon: Star,
      bg: 'bg-amber-50',
      iconColor: 'text-amber-500',
      valueColor: 'text-amber-700',
    },
    {
      label: 'Pending',
      value: orderStats?.pending?.toString() || '0',
      icon: Clock,
      bg: 'bg-orange-50',
      iconColor: 'text-orange-500',
      valueColor: 'text-orange-700',
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"> <div className="flex items-center justify-between mb-5"> <h3 className="text-base font-semibold text-gray-900">Activity Overview</h3> </div>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-xl p-4 flex flex-col gap-3 transition-transform hover:-translate-y-0.5 duration-150`}
            >
              <div className="flex items-center justify-between">
                <div className={`${stat.iconColor} p-1.5 rounded-lg bg-white/60`}>
                  <Icon size={16} />
                </div>

                <span className={`text-2xl font-bold ${stat.valueColor}`}>
                  {stat.value}
                </span>
              </div>

              <p className="text-xs font-medium text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );


}
