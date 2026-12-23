import { ICar } from "./car.interface";

export type BookingStatus =
  | "PENDING"
  | "PAID"
  | "APPROVED"
  | "COMPLETED"
  | "CANCELLED";

export interface IBookingPassenger {
  id: string;
  name: string;
  email: string;
}

export interface IBooking {
  id: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalAmount: number;
  pickupLocation: string;
  dropoffLocation: string;
  status: BookingStatus;
  transactionId?: string | null;
  paymentStatus: boolean;
  passengerId: string;
  carId: string;
  car?: ICar;
  passenger?: IBookingPassenger;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateBookingPayload {
  carId: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
}

export interface IDashboardStats {
  // Admin stats
  totalUsers?: number;
  totalDrivers?: number;
  totalCars?: number;
  totalBookings?: number;
  totalRevenue?: number;

  // Driver stats
  myCars?: number;
  myBookings?: number;
  totalEarnings?: number;

  // Passenger stats
  completedBookings?: number;
  totalSpent?: number;
}
