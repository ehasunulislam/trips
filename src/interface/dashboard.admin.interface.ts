export interface IUserItem {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "DRIVER" | "PASSENGER";
  status: "ACTIVE" | "PENDING" | "BLOCKED";
  emailVerified: boolean;
  createdAt: string;
}