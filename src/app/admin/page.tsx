import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import AdminDashboard from "./AdminDashboard";

export const instant = false;

export default async function AdminPage() {
  await connection();
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  return <AdminDashboard />;
}
