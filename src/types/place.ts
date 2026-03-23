export type PlaceCategory = 'eat' | 'drink' | 'do' | 'stay';

export type Place = {
  id: string;
  googlePlaceId?: string;
  name: string;
  category: PlaceCategory;
  neighborhood: string;
  tiaNoteEn?: string;
  tiaNoteEs?: string;
  tiaNoteJa?: string;
  tiaApproved: boolean;
  tags: string[];
  priceRange: 1 | 2 | 3 | 4;
  emoji: string;
  lat?: number;
  lng?: number;
  address?: string;
  phone?: string;
  website?: string;
  hours?: string;
  imageUrl?: string;
  createdAt: string;
};
