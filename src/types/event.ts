export type EventCategory = 'music' | 'art' | 'food' | 'markets' | 'festivals' | 'culture' | 'workshop';

export type TiaEvent = {
  id: string;
  nameEn: string;
  nameEs: string;
  nameJa: string;
  descriptionEn?: string;
  descriptionEs?: string;
  descriptionJa?: string;
  date: string;
  time: string;
  endTime?: string;
  locationName: string;
  address?: string;
  category: EventCategory;
  isFree: boolean;
  price?: string;
  recurring: boolean;
  imageUrl?: string;
  createdAt: string;
};
