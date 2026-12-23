export type CarStatus = "AVAILABLE" | "UNAVAILABLE";
export type DriverGender = "MALE" | "FEMALE" | "OTHER";

export interface IDriverPublicInfo {
  gender: DriverGender;
  experienceYears: number;
}

export interface ICarOwner {
  id: string;
  name: string;
  email: string;
  driverProfile?: IDriverPublicInfo | null;
}

export interface ICar {
  id: string;
  name: string;
  brand: string;
  model: string;
  carNumber: string;
  color: string;
  frontImage: string;
  pricePerDay: number;
  seats: number;
  location: string;
  status: CarStatus;
  ownerId: string;
  owner?: ICarOwner;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICarMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ICarFilterParams {
  searchTerm?: string;
  brand?: string;
  location?: string;
  color?: string;
  minPrice?: number | string;
  maxPrice?: number | string;
  status?: CarStatus;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface IDriverProfilePayload {
  licenseNumber: string;
  nidNumber: string;
  gender: DriverGender;
  experienceYears: number;
}
