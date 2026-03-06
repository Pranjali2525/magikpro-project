'use client';

import { useState, useEffect } from 'react';
import { announcementApi } from '../api/announcements';
import { Announcement } from '../../types/announcement';

export function useAnnouncements(brand: string) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnnouncements();
  }, [brand]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await announcementApi.getAnnouncements(brand);
      
      if (response.success) {
        setAnnouncements(response.announcements);
      } else {
        setError('Failed to load announcements');
      }
    } catch (err) {
      setError('Error loading announcements');
      console.error('Error fetching announcements:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    announcements,
    loading,
    error,
    refresh: fetchAnnouncements
  };
}