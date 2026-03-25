import { useEffect, useState } from 'react';
import { promoApi } from '../api/promos';
import { ActivePromo } from '../../types/promo';

export function useActivePromos(brand: string) {
  const [activePromos, setActivePromos] = useState<ActivePromo[]>([]);

  useEffect(() => {
    const fetchActivePromos = async () => {
      try {
        const response = await promoApi.getActivePromos(brand);
        if (response?.success && Array.isArray(response.promos)) {
          setActivePromos(response.promos);
          return;
        }
        setActivePromos([]);
      } catch {
        setActivePromos([]);
      }
    };

    fetchActivePromos();

    const refreshInterval = window.setInterval(fetchActivePromos, 5 * 60 * 1000);
    return () => window.clearInterval(refreshInterval);
  }, [brand]);

  return { activePromos };
}
