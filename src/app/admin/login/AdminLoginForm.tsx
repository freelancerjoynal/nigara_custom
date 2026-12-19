"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const onSubmitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }
    if (data.otp) {
      setStep("otp");
      setMessage("A 6-digit verification code was sent to your email.");
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  const onVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    const res = await fetch("/api/admin/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code.trim() }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Verification failed");
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  if (step === "otp") {
    return (
      <form className="admin-login-form" onSubmit={onVerifyOtp}>
        <label className="admin-login-form__field">
          <span>Verification code</span>
          <input
            className="admin-login-form__input"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="Enter 6-digit code"
            required
          />
        </label>

        <p className="admin-login-form__hint">We sent a 6-digit code to <strong>{email.trim()}</strong>. It expires in 10 minutes.</p>
        {message ? <p className="admin-login-form__msg admin-login-form__msg--ok">{message}</p> : null}
        {error ? <p className="admin-login-form__msg admin-login-form__msg--error">{error}</p> : null}

        <button className="btn btn--primary admin-login-form__submit" type="submit" disabled={loading || code.trim().length !== 6}>
        {loading ? <><span className="admin-login-form__spinner" aria-hidden="true" />Verifying...</> : "Verify & sign in"}
      </button>
        <button
          type="button"
          className="admin-login-form__toggle"
          style={{ alignSelf: "flex-start", marginTop: "0.25rem" }}
          onClick={() => { setStep("password"); setCode(""); setError(null); setMessage(null); }}
        >
          ← Back to login
        </button>
      </form>
    );
  }

  return (
    <form className="admin-login-form" onSubmit={onSubmitPassword}>
      <label className="admin-login-form__field">
        <span>Admin email</span>
        <input
          className="admin-login-form__input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="admin@example.com"
          required
        />
      </label>

      <label className="admin-login-form__field">
        <span>Password</span>
        <div className="admin-login-form__password">
          <input
            className="admin-login-form__input"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="Enter password"
            required
          />
          <button
            type="button"
            className="admin-login-form__toggle"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      <p className="admin-login-form__hint">Password is case-sensitive. After password, we’ll send an OTP code to your email.</p>
      {error ? <p className="admin-login-form__msg admin-login-form__msg--error">{error}</p> : null}

      <button className="btn btn--primary admin-login-form__submit" type="submit" disabled={loading}>
        {loading ? <><span className="admin-login-form__spinner" aria-hidden="true" />Sending code...</> : "Continue"}
      </button>
    </form>
  );
}
