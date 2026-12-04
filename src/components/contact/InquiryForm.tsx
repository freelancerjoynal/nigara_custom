"use client";

import { useState, type FormEvent } from "react";
import SectionHeading from "@/components/global/SectionHeading";
import { useContent } from "@/components/global/LanguageProvider";
import { resetInquiry, setField } from "@/store/slices/inquirySlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export default function InquiryForm() {
  const c = useContent();
  const { form } = c.contact;
  const dispatch = useAppDispatch();
  const values = useAppSelector((state) => state.inquiry.fields);
  const [prepared, setPrepared] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const labels = form.labels;

  const whatsappMessage = [
    form.messagePrefix,
    "",
    `${labels.name}: ${values.name}`,
    `${labels.business}: ${values.business}`,
    `${labels.email}: ${values.email}`,
    `${labels.phone}: ${values.phone || labels.notProvided}`,
    "",
    `${labels.requirements}:`,
    values.message,
  ].join("\n");

  const whatsappHref = `${c.site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale: c.locale }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to send inquiry");
      setPrepared(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send inquiry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section inquiry-section">
      <div className="shell inquiry-layout">
        <SectionHeading
          eyebrow={form.eyebrow}
          title={
            <>
              {form.title.before} <span className="text-ice">{form.title.accent}</span>
            </>
          }
          description={form.description}
        />

        {prepared ? (
          <div className="glass-card inquiry-ready" role="status">
            <span className="inquiry-ready__mark" aria-hidden="true">
              ✓
            </span>
            <h3>
              {form.readyTitle} {values.name.trim().split(/\s+/)[0]}.
            </h3>
            <p>
              {form.readyDescription} {c.site.phone}.
            </p>
            <p className="inquiry-ready__summary">
              <strong>{values.business}</strong> — {values.email}
              {values.phone ? ` · ${values.phone}` : ""}
            </p>
            <div className="inquiry-ready__actions">
              <a className="btn btn--primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                {form.continue} <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setPrepared(false);
                  dispatch(resetInquiry());
                }}
              >
                {form.edit}
              </button>
            </div>
          </div>
        ) : (
          <form className="glass-card inquiry-form" onSubmit={onSubmit}>
            <div className="form-grid">
              {form.fields.map((field) => (
                <div className="field" key={field.name}>
                  <label htmlFor={`inquiry-${field.name}`}>{field.label}</label>
                  <input
                    id={`inquiry-${field.name}`}
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    value={values[field.name]}
                    onChange={(event) =>
                      dispatch(setField({ field: field.name, value: event.target.value }))
                    }
                    autoComplete={
                      field.name === "name"
                        ? "name"
                        : field.name === "email"
                          ? "email"
                          : field.name === "phone"
                            ? "tel"
                            : "organization"
                    }
                  />
                </div>
              ))}
            </div>

            <div className="field">
              <label htmlFor="inquiry-message">{form.requirementsLabel}</label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={6}
                placeholder={form.requirementsPlaceholder}
                value={values.message}
                onChange={(event) =>
                  dispatch(setField({ field: "message", value: event.target.value }))
                }
              />
            </div>

            {error ? <p style={{ color: "#ffb3b3", margin: 0 }}>{error}</p> : null}

            <button type="submit" className="btn btn--primary inquiry-form__submit" disabled={loading}>
              {loading ? "..." : form.submit} <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
