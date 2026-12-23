import { BookingStatus, ICreateBookingPayload} from "@/interface/booking.interface";

const APP_URL = process.env.NEXT_PUBLIC_API_APP_URL || "http://localhost:5000/api/v1";

const getAuthHeaders = () => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// Create a new booking
export const createBookingApi = async (payload: ICreateBookingPayload) => {
  const res = await fetch(`${APP_URL}/booking`, {
    method: "POST",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Booking failed");
  return data;
};

// Verify payment
export const verifyPaymentApi = async (sessionId: string) => {
  const res = await fetch(`${APP_URL}/booking/verify-payment`, {
    method: "POST",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify({ sessionId }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Payment verification failed");
  return data;
};

// Get my bookings
export const getMyBookingsApi = async () => {
  const res = await fetch(`${APP_URL}/booking`, {
    method: "GET",
    headers: getAuthHeaders(),
    credentials: "include",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch bookings");
  return data;
};

// update booking status (for admin)
export const updateBookingStatusApi = async (
  id: string,
  status: BookingStatus
) => {
  const res = await fetch(`${APP_URL}/booking/${id}/status`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update booking status");
  return data;
};

// Get dashboard stats
export const getDashboardStatsApi = async () => {
  const res = await fetch(`${APP_URL}/booking/dashboard-stats`, {
    method: "GET",
    headers: getAuthHeaders(),
    credentials: "include",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch dashboard stats");
  return data;
};
