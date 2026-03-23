import { useState, useEffect } from 'react';
import type { Place } from '@/src/types/place';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

type SupabasePlace = {
  id: string;
  google_place_id: string | null;
  name: string;
  category: 'eat' | 'drink' | 'do' | 'stay';
  neighborhood: string | null;
  tia_note_en: string | null;
  tia_note_es: string | null;
  tia_note_ja: string | null;
  tia_approved: boolean;
  tags: string[];
  price_range: number | null;
  emoji: string | null;
  lat: number | null;
  lng: number | null;
  address: string | null;
  phone: string | null;
  website: string | null;
  hours: string | null;
  image_url: string | null;
};

const mapToPlace = (sp: SupabasePlace): Place => ({
  id: sp.id,
  googlePlaceId: sp.google_place_id ?? undefined,
  name: sp.name,
  category: sp.category,
  neighborhood: sp.neighborhood ?? '',
  tiaNoteEn: sp.tia_note_en ?? undefined,
  tiaNoteEs: sp.tia_note_es ?? undefined,
  tiaNoteJa: sp.tia_note_ja ?? undefined,
  tiaApproved: sp.tia_approved,
  tags: sp.tags ?? [],
  priceRange: (sp.price_range ?? 2) as 1 | 2 | 3 | 4,
  emoji: sp.emoji ?? '📌',
  lat: sp.lat ?? undefined,
  lng: sp.lng ?? undefined,
  address: sp.address ?? undefined,
  phone: sp.phone ?? undefined,
  website: sp.website ?? undefined,
  hours: sp.hours ?? undefined,
  imageUrl: sp.image_url ?? undefined,
  createdAt: '',
});

const fetchPlaces = async (params?: { category?: string; tiaApproved?: boolean }): Promise<Place[]> => {
  let url = `${SUPABASE_URL}/rest/v1/places?select=*&order=tia_approved.desc,name.asc`;
  if (params?.category) url += `&category=eq.${params.category}`;
  if (params?.tiaApproved) url += `&tia_approved=eq.true`;

  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  if (!res.ok) return [];
  const data: SupabasePlace[] = await res.json();
  return data.map(mapToPlace);
};

const fetchPlaceById = async (id: string): Promise<Place | null> => {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/places?id=eq.${id}&select=*`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  if (!res.ok) return null;
  const data: SupabasePlace[] = await res.json();
  return data[0] ? mapToPlace(data[0]) : null;
};

export const useSupabasePlaces = (params?: { category?: string; tiaApproved?: boolean }) => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchPlaces(params).then((data) => {
      if (!cancelled) {
        setPlaces(data);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [params?.category, params?.tiaApproved]);

  return { places, loading };
};

export const useSupabasePlace = (id: string) => {
  const [place, setPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchPlaceById(id).then((data) => {
      if (!cancelled) {
        setPlace(data);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  return { place, loading };
};
