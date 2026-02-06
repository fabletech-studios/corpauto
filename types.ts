
export enum VehicleCategory {
  ALL = 'All',
  TRUCKS = 'Trucks',
  SUVS = 'SUVs',
  CARS = 'Cars',
  VANS = 'Vans',
  LUXURY = 'Luxury'
}

export interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  price: string;
  mileage: string;
  category: VehicleCategory;
  imageUrl?: string;
  images?: string[];
  stockNumber: string;
  drivetrain?: string;
  transmission?: string;
  fuel?: string;
  isFeatured?: boolean;
  isEnhanced?: boolean;
}

export interface Testimonial {
  id: number;
  author: string;
  quote: string;
}
