const API_URL = process.env.NEXT_PUBLIC_API_API_URL || "http://localhost:5000/api/v1";

const getAuthHeaders = () => {
  const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// 1. get all users (optional filters: role, status)
export const getAllUsersApi = async (params?: { role?: string; status?: string }) => {
  const query = new URLSearchParams();
  if (params?.role) query.append("role", params.role);
  if (params?.status) query.append("status", params.status);

  const queryString = query.toString() ? `?${query.toString()}` : "";

  const res = await fetch(`${API_URL}/admin/get-all-user${queryString}`, {
    method: "GET",
    headers: getAuthHeaders(),
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch users");
  return data;
};

// 2. update user status (payload: { email, status })
export const updateUserStatusApi = async (payload: {
  email: string;
  status: "ACTIVE" | "BLOCKED" | "PENDING";
}) => {
  const res = await fetch(`${API_URL}/admin/status`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update user status");
  return data;
};

// 3. update user role (payload: { user_email, role })
export const updateUserRoleApi = async (payload: {
  user_email: string;
  role: "ADMIN" | "DRIVER" | "PASSENGER";
}) => {
  const res = await fetch(`${API_URL}/admin/update-role`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to update user role");
  return data;
};