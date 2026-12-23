import { Pitch } from './types';

// Invented venues for the demo. Phone numbers are deliberately invalid.
export const SAMPLE_PITCHES: Pitch[] = [
  { id: 'p1', name: { en: 'Green Arena', ar: 'جرين أرينا' }, area: { en: 'Nasr City', ar: 'مدينة نصر' },
    location: { lat: 30.056, lng: 31.33 }, phone: '+200000000001', whatsapp: '+200000000001',
    playersPerSide: [5, 6], surface: 'artificial', pricePerHour: 350, facilities: ['lighting', 'parking', 'cafe'] },
  { id: 'p2', name: { en: 'Corner Kick Courts', ar: 'ملاعب ركنية' }, area: { en: 'Maadi', ar: 'المعادي' },
    location: { lat: 29.96, lng: 31.257 }, phone: '+200000000002', whatsapp: '+200000000002',
    playersPerSide: [5, 6], surface: 'artificial', pricePerHour: 400, facilities: ['lighting', 'showers', 'lockers'] },
  { id: 'p3', name: { en: 'Skyline Sports Club', ar: 'سكاي لاين الرياضي' }, area: { en: 'New Cairo', ar: 'القاهرة الجديدة' },
    location: { lat: 30.03, lng: 31.47 }, phone: '+200000000003', whatsapp: '+200000000003',
    playersPerSide: [7], surface: 'natural', pricePerHour: 650, facilities: ['lighting', 'parking', 'showers', 'cafe'] },
  { id: 'p4', name: { en: 'Oasis Pitch', ar: 'ملعب الواحة' }, area: { en: 'Heliopolis', ar: 'مصر الجديدة' },
    location: { lat: 30.091, lng: 31.322 }, phone: '+200000000004', whatsapp: '+200000000004',
    playersPerSide: [5], surface: 'indoor', pricePerHour: 450, facilities: ['lighting', 'lockers'] },
  { id: 'p5', name: { en: 'Hills Field', ar: 'ملعب التلال' }, area: { en: '6th of October', ar: '٦ أكتوبر' },
    location: { lat: 29.935, lng: 30.926 }, phone: '+200000000005', whatsapp: '+200000000005',
    playersPerSide: [11], surface: 'natural', pricePerHour: 900, facilities: ['parking', 'showers', 'lockers'] },
  { id: 'p6', name: { en: 'Falcon Arena', ar: 'ساحة الصقور' }, area: { en: 'El Shorouk', ar: 'الشروق' },
    location: { lat: 30.121, lng: 31.603 }, phone: '+200000000006', whatsapp: '+200000000006',
    playersPerSide: [5, 7], surface: 'artificial', pricePerHour: 300, facilities: ['lighting', 'parking'] },
  { id: 'p7', name: { en: 'Nile Corner', ar: 'ركن النيل' }, area: { en: 'Zamalek', ar: 'الزمالك' },
    location: { lat: 30.061, lng: 31.22 }, phone: '+200000000007', whatsapp: '+200000000007',
    playersPerSide: [5], surface: 'artificial', pricePerHour: 500, facilities: ['lighting', 'cafe'] },
  { id: 'p8', name: { en: 'Delta Courts', ar: 'ملاعب الدلتا' }, area: { en: 'Dokki', ar: 'الدقي' },
    location: { lat: 30.038, lng: 31.211 }, phone: '+200000000008', whatsapp: '+200000000008',
    playersPerSide: [5, 6], surface: 'artificial', pricePerHour: 380, facilities: ['lighting', 'lockers'] },
  { id: 'p9', name: { en: 'Palm Park Pitches', ar: 'ملاعب بالم بارك' }, area: { en: 'Sheikh Zayed', ar: 'الشيخ زايد' },
    location: { lat: 30.019, lng: 30.971 }, phone: '+200000000009', whatsapp: '+200000000009',
    playersPerSide: [7, 11], surface: 'natural', pricePerHour: 750, facilities: ['parking', 'showers', 'cafe', 'lighting'] },
  { id: 'p10', name: { en: 'Rehab Sports Yard', ar: 'ساحة الرحاب الرياضية' }, area: { en: 'Rehab City', ar: 'الرحاب' },
    location: { lat: 30.06, lng: 31.49 }, phone: '+200000000010', whatsapp: '+200000000010',
    playersPerSide: [5, 6], surface: 'artificial', pricePerHour: 420, facilities: ['lighting', 'parking', 'cafe'] },
];

const BY_ID = new Map(SAMPLE_PITCHES.map((pitch) => [pitch.id, pitch]));

export function getPitch(id: string): Pitch | undefined {
  return BY_ID.get(id);
}
