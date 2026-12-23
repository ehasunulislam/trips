import { ICarFilterParams, IDriverProfilePayload} from "@/interface/car.interface";

const APP_URL = process.env.NEXT_PUBLIC_API_App_UrlAPP_URL || "http://localhost:5000/api/v1";

const getAuthHeaders = (isFormData = false) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
  return {
    ...(!isFormData ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// get all cars (Server-side Search, Filter, Sort & Pagination)
export const getAllCarsApi = async (params: ICarFilterParams) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.append(key, String(value));
    }
  });

  const queryString = query.toString() ? `?${query.toString()}` : "";
  const res = await fetch(`${APP_URL}/car${queryString}`, {
    method: "GET",
    cache: "no-store",
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch cars");
  return data;
};

// get single car details
export const getSingleCarApi = async (id: string) => {
  const res = await fetch(`${APP_URL}/car/${id}`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Car not found");
  return data;
};

// driver profile upsert (create or update)
export const upsertDriverProfileApi = async (payload: IDriverProfilePayload) => {
  const res = await fetch(`${APP_URL}/car/driver-profile`, {
    method: "POST",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to save driver profile");
  return data;
};

// get my cars (for logged-in user)
export const getMyCarsApi = async () => {
  const res = await fetch(`${APP_URL}/car/my-cars`, {
    method: "GET",
    headers: getAuthHeaders(),
    credentials: "include",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch your cars");
  return data;
};

// create new car
export const createCarApi = async (formData: FormData) => {
  const res = await fetch(`${APP_URL}/car`, {
    method: "POST",
    headers: getAuthHeaders(true),
    credentials: "include",
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to add car");
  return data;
};

// update car details
export const updateCarApi = async (
  id: string,
  payload: Record<string, unknown>
) => {
  const res = await fetch(`${APP_URL}/car/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update car");
  return data;
};

// delete car
export const deleteCarApi = async (id: string) => {
  const res = await fetch(`${APP_URL}/car/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
    credentials: "include",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to delete car");
  return data;
};
