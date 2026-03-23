import { useState, useEffect } from 'react';
import type { TiaEvent } from '@/src/types/event';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

type SupabaseEvent = {
  id: string;
  name_en: string;
  name_es: string | null;
  name_ja: string | null;
  description_en: string | null;
  description_es: string | null;
  description_ja: string | null;
  date: string;
  time: string;
  end_time: string | null;
  location_name: string | null;
  address: string | null;
  category: string;
  is_free: boolean;
  price: string | null;
  recurring: boolean;
  image_url: string | null;
};

const mapToEvent = (se: SupabaseEvent): TiaEvent => ({
  id: se.id,
  nameEn: se.name_en,
  nameEs: se.name_es ?? se.name_en,
  nameJa: se.name_ja ?? se.name_en,
  descriptionEn: se.description_en ?? undefined,
  descriptionEs: se.description_es ?? undefined,
  descriptionJa: se.description_ja ?? undefined,
  date: se.date,
  time: se.time,
  endTime: se.end_time ?? undefined,
  locationName: se.location_name ?? '',
  address: se.address ?? undefined,
  category: se.category as TiaEvent['category'],
  isFree: se.is_free,
  price: se.price ?? undefined,
  recurring: se.recurring,
  imageUrl: se.image_url ?? undefined,
  createdAt: '',
});

export const useSupabaseEvents = () => {
  const [events, setEvents] = useState<TiaEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`${SUPABASE_URL}/rest/v1/events?select=*&order=date.asc,time.asc`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    })
      .then((res) => res.json())
      .then((data: SupabaseEvent[]) => {
        if (!cancelled) {
          setEvents(data.map(mapToEvent));
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return { events, loading };
};
