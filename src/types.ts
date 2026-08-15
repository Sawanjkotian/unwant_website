export interface PartnerInquiry {
  fullName: string;
  email: string;
  phone: string;
  propertyType: 'co-living' | 'pg' | 'hostel' | 'apartment' | 'other';
  propertyName: string;
  city: string;
  totalBeds: number;
  message?: string;
}

export interface WashCycle {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  badge?: string;
  iconName: string;
}

export interface Machine {
  id: string;
  name: string;
  type: 'Front Load Heavy Duty' | 'Top Load Speed Wash';
  status: 'available' | 'in_use' | 'maintenance';
  currentCycleTimeLeft?: number;
  capacityKg: number;
  propertyLocation: string;
}

export interface FAQItem {
  id: string;
  category: 'residents' | 'partners' | 'investors';
  question: string;
  answer: string;
}

export interface Metric {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}
