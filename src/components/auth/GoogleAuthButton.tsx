"use client";

import { GoogleLogin, CredentialResponse } from "@react-oauth/google";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { googleLoginApi } from "@/service/auth.service";

interface GoogleAuthButtonProps {
  text?: "signin_with" | "signup_with" | "continue_with";
}

const GoogleAuthButton = ({ text = "continue_with" }: GoogleAuthButtonProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "/";

  const handleSuccess = async (credentialResponse: CredentialResponse) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.error("Failed to retrieve Google token.");
      return;
    }

    const loadingToast = toast.loading("Signing in with Google...");

    try {
      const res = await googleLoginApi(idToken);

      if (res.data?.accessToken) {
        localStorage.setItem("accessToken", res.data.accessToken);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      toast.success(res.message || "Google login successful!", {
        id: loadingToast,
      });

      router.push(redirectPath);
      router.refresh();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Google login failed!";
      toast.error(message, { id: loadingToast });
    }
  };

  return (
    <div className="flex w-full justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => toast.error("Google Sign-In was cancelled or failed.")}
        theme="outline"
        size="large"
        text={text}
        shape="rectangular"
        width="380"
      />
    </div>
  );
};

export default GoogleAuthButton;
