import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import AdminLoginForm from "./AdminLoginForm";

export const instant = false;

export default async function AdminLoginPage() {
  await connection();
  if (await isAdminAuthenticated()) redirect("/admin");
  return (
    <main className="admin-shell">
      <div className="shell" style={{ maxWidth: 760 }}>
        <div className="admin-card">
          <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />Admin</p>
          <h1 className="section-title" style={{ marginBottom: "0.5rem" }}>Dashboard Login</h1>
          <p className="admin-muted" style={{ marginBottom: "1.25rem" }}>
            Sign in with your admin email and password. A one-time code will be sent for verification.
          </p>
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}
