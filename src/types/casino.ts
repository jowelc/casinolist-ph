export type CasinoType =
  | "Integrated Resort"
  | "Hotel Casino"
  | "Resort Casino"
  | "Electronic Gaming";

export type Region =
  | "Metro Manila"
  | "Pampanga"
  | "Cebu"
  | "Ilocos Norte"
  | "Cavite"
  | "Batangas"
  | "Rizal"
  | "Clark Freeport Zone"
  | "Entertainment City";

export type Amenity =
  | "Hotel"
  | "Restaurants"
  | "Parking"
  | "Live Entertainment"
  | "VIP Rooms"
  | "Table Games"
  | "Slot Machines"
  | "Shopping";

export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  date: string;
  text: string;
}

export interface Casino {
  id: string;
  name: string;
  slug: string;
  city: string;
  region: Region;
  address: string;
  casinoType: CasinoType;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  coverImageUrl: string;
  amenities: Amenity[];
  openingHours: string;
  phone: string;
  website: string;
  latitude: number;
  longitude: number;
  reviews: Review[];
}

export interface FilterState {
  search: string;
  region: Region | "";
  casinoType: CasinoType | "";
  amenities: Amenity[];
  minRating: number;
}
