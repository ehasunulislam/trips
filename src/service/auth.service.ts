import { IVerifyOtpPayload, TLoginFormValues, TRegisterFormValues } from "@/validation/auth.validation";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

// register user and send OTP
export const registerUserApi = async (payload: TRegisterFormValues) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};

// match the OTP and create the user account 
export const verifyEmailOtpApi = async (payload: IVerifyOtpPayload) => {
  const res = await fetch(`${API_URL}/auth/verify-email`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", 
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "OTP verification failed");
  }

  return data;
};


// logout user 
export const logoutUserApi = async () => {
  const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;

  const res = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
    credentials: "include",
  });

  return res.ok;
};


// Login user  
export const loginUserApi = async (payload: TLoginFormValues) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // ব্যাকএন্ডের httpOnly aToken ও rToken কুকি সেভ করার জন্য
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};


//  Forgot Password - OTP send
export const forgotPasswordApi = async (payload: { email: string }) => {
  const res = await fetch(`${API_URL}/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to send OTP");
  return data;
};

//  Forgot Password OTP Verify
export const verifyForgotOtpApi = async (payload: { email: string; otp: string }) => {
  const res = await fetch(`${API_URL}/auth/verify-forgot-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Invalid or expired OTP");
  return data;
};

//  Reset Password
export const resetPasswordApi = async (payload: {
  email: string;
  newPassword: string;
  confirmPassword: string;
}) => {
  const res = await fetch(`${API_URL}/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to reset password");
  return data;
};


// Google Login 
export const googleLoginApi = async (idToken: string) => {
  const res = await fetch(`${API_URL}/auth/google-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", 
    body: JSON.stringify({ idToken }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Google login failed");
  }
  return data;
};