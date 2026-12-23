"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getAllUsersApi,
  updateUserRoleApi,
  updateUserStatusApi,
} from "@/service/user.service";
import { Users, CheckCircle2, Ban } from "lucide-react";
import PrivateRoute from "@/components/authGurd/PrivateRoute";

interface IUserItem {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "DRIVER" | "PASSENGER";
  status: "ACTIVE" | "PENDING" | "BLOCKED";
  emailVerified: boolean;
  createdAt: string;
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState<IUserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadUsers = async () => {
      try {
        const res = await getAllUsersApi({
          role: roleFilter || undefined,
          status: statusFilter || undefined,
        });
        if (!ignore) {
          setUsers(res.data || []);
        }
      } catch (error: unknown) {
        if (!ignore) {
          toast.error(
            error instanceof Error ? error.message : "Failed to load users"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      ignore = true;
    };
  }, [roleFilter, statusFilter, refreshTrigger]);

  const handleRoleFilterChange = (val: string) => {
    setLoading(true);
    setRoleFilter(val);
  };

  const handleStatusFilterChange = (val: string) => {
    setLoading(true);
    setStatusFilter(val);
  };

  const handleRoleChange = async (
    user_email: string,
    newRole: "ADMIN" | "DRIVER" | "PASSENGER"
  ) => {
    const toastId = toast.loading("Updating role...");
    try {
      const res = await updateUserRoleApi({ user_email, role: newRole });
      toast.success(res.message || "Role updated!", { id: toastId });
      setRefreshTrigger((prev) => prev + 1);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Role update failed",
        { id: toastId }
      );
    }
  };

  const handleStatusChange = async (
    email: string,
    newStatus: "ACTIVE" | "BLOCKED" | "PENDING"
  ) => {
    const toastId = toast.loading("Updating status...");
    try {
      const res = await updateUserStatusApi({ email, status: newStatus });
      toast.success(res.message || "Status updated!", { id: toastId });
      setRefreshTrigger((prev) => prev + 1);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Status update failed",
        { id: toastId }
      );
    }
  };

  return (
    <PrivateRoute allowedRoles={["ADMIN"]}>
      <div className="space-y-6">
        {/* Header & Filters */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-6 shadow-xs sm:flex-row sm:items-center">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[#041A2A]">
              <Users className="h-6 w-6 text-[#0174B7]" /> Manage Users
            </h1>
            <p className="text-sm text-slate-500">
              Approve pending drivers, manage user roles, or block accounts.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={roleFilter}
              onChange={(e) => handleRoleFilterChange(e.target.value)}
              className="select select-bordered select-sm rounded-xl bg-white"
            >
              <option value="">All Roles</option>
              <option value="PASSENGER">Passenger</option>
              <option value="DRIVER">Driver</option>
              <option value="ADMIN">Admin</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => handleStatusFilterChange(e.target.value)}
              className="select select-bordered select-sm rounded-xl bg-white"
            >
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="BLOCKED">Blocked</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto rounded-2xl bg-white shadow-xs">
          {loading ? (
            <div className="flex h-60 items-center justify-center">
              <span className="loading loading-spinner loading-lg text-[#0174B7]" />
            </div>
          ) : users.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              No users found matching your filters.
            </div>
          ) : (
            <table className="table w-full">
              <thead className="bg-slate-50 text-xs font-bold text-slate-600 uppercase">
                <tr>
                  <th>User Info</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Change Role</th>
                  <th>Status Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/70">
                    <td>
                      <div className="font-bold text-[#041A2A]">{u.name}</div>
                      <div className="text-xs text-slate-500">{u.email}</div>
                    </td>

                    <td>
                      <span className="badge badge-sm border-none bg-[#0174B7]/10 font-bold text-[#0174B7]">
                        {u.role}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge badge-sm font-semibold text-white border-none ${
                          u.status === "ACTIVE"
                            ? "bg-emerald-500"
                            : u.status === "PENDING"
                            ? "bg-amber-500"
                            : "bg-red-500"
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>

                    {/* Change Role Dropdown */}
                    <td>
                      <select
                        value={u.role}
                        onChange={(e) =>
                          handleRoleChange(
                            u.email,
                            e.target.value as "ADMIN" | "DRIVER" | "PASSENGER"
                          )
                        }
                        className="select select-bordered select-xs rounded-lg bg-white font-medium"
                      >
                        <option value="PASSENGER">PASSENGER</option>
                        <option value="DRIVER">DRIVER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>

                    {/* Status Control Buttons */}
                    <td>
                      <div className="flex flex-wrap gap-2">
                        {u.status !== "ACTIVE" && (
                          <button
                            onClick={() => handleStatusChange(u.email, "ACTIVE")}
                            className="btn btn-xs border-none bg-emerald-500 text-white hover:bg-emerald-600"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {u.status === "PENDING" ? "Approve" : "Activate"}
                          </button>
                        )}

                        {u.status !== "BLOCKED" && (
                          <button
                            onClick={() => handleStatusChange(u.email, "BLOCKED")}
                            className="btn btn-xs border-none bg-red-500 text-white hover:bg-red-600"
                          >
                            <Ban className="h-3.5 w-3.5" /> Block
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </PrivateRoute>
  );
}
