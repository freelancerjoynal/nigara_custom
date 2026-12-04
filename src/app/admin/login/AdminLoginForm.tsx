"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submitCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }
    setStep("otp");
    setMessage("OTP sent to your admin email. Enter the 6-digit code.");
  };

  const submitOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    const res = await fetch("/api/admin/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "OTP verification failed");
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  if (step === "otp") {
    return (
      <form className="admin-form" onSubmit={submitOtp}>
        <p className="admin-muted" style={{ margin: 0 }}>We sent a 6-digit code to <strong>{email}</strong>.</p>
        <label>
          OTP Code
          <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" autoComplete="one-time-code" placeholder="123456" required />
        </label>
        {message ? <p style={{ color: "#9ef0c0", margin: 0 }}>{message}</p> : null}
        {error ? <p style={{ color: "#ffb3b3", margin: 0 }}>{error}</p> : null}
        <div className="admin-actions">
          <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? "Verifying..." : "Verify OTP"}</button>
          <button className="btn btn--ghost" type="button" onClick={() => { setStep("credentials"); setCode(""); setError(null); setMessage(null); }}>Back</button>
        </div>
      </form>
    );
  }

  return (
    <form className="admin-form" onSubmit={submitCredentials}>
      <label>
        Admin Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      </label>
      {error ? <p style={{ color: "#ffb3b3", margin: 0 }}>{error}</p> : null}
      <div className="admin-actions">
        <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? "Sending OTP..." : "Continue"}</button>
      </div>
    </form>
  );
}
