"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { upsertDriverProfileApi } from "@/service/car.service";
import { DriverGender } from "@/interface/car.interface";
import { UserCheck, ShieldCheck } from "lucide-react";
import PrivateRoute from "@/components/authGurd/PrivateRoute";

export default function DriverVerificationPage() {
  const [formData, setFormData] = useState({
    licenseNumber: "",
    nidNumber: "",
    gender: "MALE" as DriverGender,
    experienceYears: 1,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const toastId = toast.loading("Saving driver verification details...");
    try {
      setSubmitting(true);
      const res = await upsertDriverProfileApi({
        ...formData,
        experienceYears: Number(formData.experienceYears),
      });
      toast.success(
        res.message || "Driver profile submitted! Wait for Admin approval if status is Pending.",
        { id: toastId }
      );
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save profile", {
        id: toastId,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PrivateRoute allowedRoles={["DRIVER"]}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow-xs">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[#041A2A]">
            <UserCheck className="h-6 w-6 text-[#0174B7]" /> Driver Verification Profile
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Your NID and Driving License are strictly private and visible only to Admin for verification.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#041A2A]">
                  Driving License Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DL-987654321"
                  value={formData.licenseNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, licenseNumber: e.target.value })
                  }
                  className="input input-bordered w-full rounded-xl bg-white text-sm text-[#041A2A]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#041A2A]">
                  National ID (NID) Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 1998123456789"
                  value={formData.nidNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, nidNumber: e.target.value })
                  }
                  className="input input-bordered w-full rounded-xl bg-white text-sm text-[#041A2A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#041A2A]">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value as DriverGender })
                  }
                  className="select select-bordered w-full rounded-xl bg-white text-sm text-[#041A2A]"
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#041A2A]">
                  Years of Driving Experience
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={formData.experienceYears}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      experienceYears: Number(e.target.value),
                    })
                  }
                  className="input input-bordered w-full rounded-xl bg-white text-sm text-[#041A2A]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn h-11 w-full rounded-xl border-none bg-[#0174B7] text-white hover:bg-[#015d94]"
            >
              {submitting ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" /> Submit Verification Details
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </PrivateRoute>
  );
}
