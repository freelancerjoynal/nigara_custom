import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import AdminLoginForm from "./AdminLoginForm";

export const instant = false;

export default async function AdminLoginPage() {
  await connection();
  if (await isAdminAuthenticated()) redirect("/admin");

  return (
    <main className="admin-login">
      <div className="admin-login__bg" aria-hidden="true">
        <div className="admin-login__orb admin-login__orb--a" />
        <div className="admin-login__orb admin-login__orb--b" />
      </div>
      <div className="admin-login__shell">
        <div className="admin-login__brand">
          <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />Niagara Custom</p>
          <h1 className="admin-login__title">Admin <span className="text-gold">Dashboard</span></h1>
          <p className="admin-login__lead">
            Manage clients, services, products, gallery, blog posts, and customer inquiries from one place.
          </p>
          <div className="admin-login__points">
            <div className="admin-login__point"><span>01</span><p>Secure email + password sign in</p></div>
            <div className="admin-login__point"><span>02</span><p>Simple, secure dashboard access</p></div>
            <div className="admin-login__point"><span>03</span><p>Update website content instantly</p></div>
          </div>
        </div>

        <div className="admin-login__card">
          <div className="admin-login__card-top">
            <p className="admin-login__card-eyebrow">Secure access</p>
            <h2>Sign in</h2>
            <p>Use your admin email and password to access the dashboard.</p>
          </div>
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}
