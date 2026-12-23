import { Localized } from '@/lib/localized';

export type Surface = 'artificial' | 'natural' | 'indoor';
export type Facility = 'parking' | 'showers' | 'lighting' | 'cafe' | 'lockers';

export type Pitch = {
  id: string;
  name: Localized;
  area: Localized;
  location: { lat: number; lng: number };
  phone: string;
  whatsapp: string;
  playersPerSide: number[];
  surface: Surface;
  pricePerHour: number; // EGP, starting price
  facilities: Facility[];
};
