"use client";

import { useEffect, useMemo, useState } from "react";

type Tab = "dashboard" | "settings" | "clients" | "reviews" | "services" | "products" | "posts" | "gallery" | "heroSlides" | "contacts";
type AnyItem = Record<string, any>;

async function api(path: string, options?: RequestInit) {
  const res = await fetch(path, { ...options, headers: { "Content-Type": "application/json", ...(options?.headers || {}) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

async function uploadFile(file: File, folder: string) {
  const form = new FormData();
  form.append("file", file);
  form.append("folder", folder);
  const res = await fetch("/api/admin/upload", { method: "POST", body: form });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed");
  return data as { url: string; publicId: string; width: number; height: number };
}

const emptyClient = { slug:"", imageUrl:"", publicId:"", sortOrder:0, active:true, nameEn:"", nameBn:"", sectorEn:"", sectorBn:"", projectEn:"", projectBn:"", labelEn:"", labelBn:"", feedbackEn:"", feedbackBn:"", detailEn:"", detailBn:"" };
const emptyReview = { sortOrder:0, active:true, imageUrl:"", publicId:"" };
const emptyService = { number:"", sortOrder:0, active:true, titleEn:"", titleBn:"", descriptionEn:"", descriptionBn:"", imageUrl:"", publicId:"" };
const emptyProduct = { sortOrder:0, active:true, titleEn:"", titleBn:"", noteEn:"", noteBn:"", imageUrl:"", publicId:"", accent:"blue" };
const emptyPost = { slug:"", sortOrder:0, active:true, imageUrl:"", publicId:"", titleEn:"", titleBn:"", excerptEn:"", excerptBn:"", bodyEn:"", bodyBn:"" };
const emptyGallery = { sortOrder:0, active:true, src:"", publicId:"", altEn:"", altBn:"", titleEn:"", titleBn:"", captionEn:"", captionBn:"", width:1200, height:1600 };
const emptyHeroSlide = { sortOrder:0, active:true, imageUrl:"", publicId:"", altEn:"", altBn:"" };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="ad-field"><span>{label}</span>{children}</label>;
}
function Input(props: React.InputHTMLAttributes<HTMLInputElement>) { return <input className="ad-input" {...props} />; }
function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea className="ad-input ad-textarea" {...props} />; }
function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) { return <select className="ad-input" {...props} />; }

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [modal, setModal] = useState<null | "clients" | "reviews" | "services" | "products" | "posts" | "gallery" | "heroSlides">(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactDetail, setContactDetail] = useState<AnyItem | null>(null);
  const [replySubject, setReplySubject] = useState("");
  const [replyMessage, setReplyMessage] = useState("");

  const [settings, setSettings] = useState<AnyItem>({ logoUrl:"", logoPublicId:"", whatsappNumber:"", whatsappNumberIntl:"", phone:"", phoneIntl:"", addressEn:"", addressBn:"", contactEmail:"", heroMode:"video", heroVideoUrl:"", heroVideoPublicId:"" });
  const [clients, setClients] = useState<AnyItem[]>([]);
  const [reviews, setReviews] = useState<AnyItem[]>([]);
  const [services, setServices] = useState<AnyItem[]>([]);
  const [products, setProducts] = useState<AnyItem[]>([]);
  const [posts, setPosts] = useState<AnyItem[]>([]);
  const [gallery, setGallery] = useState<AnyItem[]>([]);
  const [heroSlides, setHeroSlides] = useState<AnyItem[]>([]);
  const [contacts, setContacts] = useState<AnyItem[]>([]);

  const [clientForm, setClientForm] = useState<AnyItem>(emptyClient);
  const [reviewForm, setReviewForm] = useState<AnyItem>(emptyReview);
  const [serviceForm, setServiceForm] = useState<AnyItem>(emptyService);
  const [productForm, setProductForm] = useState<AnyItem>(emptyProduct);
  const [postForm, setPostForm] = useState<AnyItem>(emptyPost);
  const [galleryForm, setGalleryForm] = useState<AnyItem>(emptyGallery);
  const [heroSlideForm, setHeroSlideForm] = useState<AnyItem>(emptyHeroSlide);
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = async (t: Tab = tab) => {
    setLoading(true); setErr(null);
    try {
      if (t === "dashboard") {
        const results = await Promise.allSettled([
          api("/api/admin/settings"), api("/api/admin/clients"), api("/api/admin/services"),
          api("/api/admin/products"), api("/api/admin/posts"), api("/api/admin/gallery"), api("/api/admin/hero-slides"), api("/api/admin/contacts"), api("/api/admin/reviews"),
        ]);
        const val = (i: number) => results[i].status === "fulfilled" ? (results[i] as PromiseFulfilledResult<any>).value : null;
        const s = val(0), c = val(1), sv = val(2), p = val(3), b = val(4), g = val(5), hs = val(6), ct = val(7), rv = val(8);
        if (s?.settings) setSettings(s.settings);
        if (c) setClients(c.items || []);
        if (rv) setReviews(rv.items || []);
        if (sv) setServices(sv.items || []);
        if (p) setProducts(p.items || []);
        if (b) setPosts(b.items || []);
        if (g) setGallery(g.items || []);
        if (hs) setHeroSlides(hs.items || []);
        if (ct) setContacts(ct.items || []);
        const failed = results.find((r) => r.status === "rejected") as PromiseRejectedResult | undefined;
        if (failed) setErr(failed.reason?.message || "Some data could not be loaded.");
      }
      if (t === "settings") { const d = await api("/api/admin/settings"); if (d.settings) setSettings(d.settings); }
      if (t === "clients") { const d = await api("/api/admin/clients"); setClients(d.items || []); }
      if (t === "reviews") { const d = await api("/api/admin/reviews"); setReviews(d.items || []); }
      if (t === "services") { const d = await api("/api/admin/services"); setServices(d.items || []); }
      if (t === "products") { const d = await api("/api/admin/products"); setProducts(d.items || []); }
      if (t === "posts") { const d = await api("/api/admin/posts"); setPosts(d.items || []); }
      if (t === "gallery") { const d = await api("/api/admin/gallery"); setGallery(d.items || []); }
      if (t === "heroSlides") {
        const [s, hs] = await Promise.all([api("/api/admin/settings"), api("/api/admin/hero-slides")]);
        if (s?.settings) setSettings(s.settings);
        setHeroSlides(hs.items || []);
      }
      if (t === "contacts") { const d = await api("/api/admin/contacts"); setContacts(d.items || []); }
    } catch (e: any) { setErr(e.message || "Failed to load data"); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(tab); }, [tab]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 3000); return () => clearTimeout(t); }, [msg]);
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("ad-menu-open");
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.body.classList.remove("ad-menu-open"); window.removeEventListener("keydown", onKey); };
  }, [menuOpen]);
  useEffect(() => { setMenuOpen(false); }, [tab]);

  const stats = useMemo(() => ([
    { label: "Clients", value: clients.length, tone: "blue", tab: "clients" as Tab },
    { label: "Client Reviews", value: reviews.length, tone: "pink", tab: "reviews" as Tab },
    { label: "Services", value: services.length, tone: "green", tab: "services" as Tab },
    { label: "Products", value: products.length, tone: "gold", tab: "products" as Tab },
    { label: "Blog Posts", value: posts.length, tone: "purple", tab: "posts" as Tab },
    { label: "Gallery Images", value: gallery.length, tone: "pink", tab: "gallery" as Tab },
    { label: "Hero Slides", value: heroSlides.length, tone: "blue", tab: "heroSlides" as Tab },
    { label: "Contact Messages", value: contacts.length, tone: "teal", tab: "contacts" as Tab },
  ]), [clients, reviews, services, products, posts, gallery, heroSlides, contacts]);

  const saveSettings = async () => {
    setLoading(true); setErr(null); setMsg(null);
    try { await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(settings) }); setMsg("Settings saved."); }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const saveHeroSettings = async (patch: AnyItem) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    setLoading(true); setErr(null); setMsg(null);
    try {
      await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(next) });
      setMsg(patch.heroMode ? (patch.heroMode === "video" ? "Video mode is now active on the homepage." : "Image slider mode is now active on the homepage.") : "Hero video saved.");
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const onHeroVideoUpload = async (file: File) => {
    setLoading(true); setErr(null); setMsg(null);
    try {
      const data = await uploadFile(file, "niagara-custom/hero");
      await saveHeroSettings({ heroVideoUrl: data.url, heroVideoPublicId: data.publicId });
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const logout = async () => { await fetch("/api/admin/logout", { method: "POST" }); window.location.href = "/admin/login"; };

  const openCreate = (kind: "clients"|"reviews"|"services"|"products"|"posts"|"gallery"|"heroSlides") => {
    setEditingId(null); setErr(null); setMsg(null);
    if (kind === "clients") setClientForm(emptyClient);
    if (kind === "reviews") setReviewForm(emptyReview);
    if (kind === "services") setServiceForm(emptyService);
    if (kind === "products") setProductForm(emptyProduct);
    if (kind === "posts") setPostForm(emptyPost);
    if (kind === "gallery") setGalleryForm(emptyGallery);
    if (kind === "heroSlides") setHeroSlideForm(emptyHeroSlide);
    setModal(kind);
  };
  const openEdit = (kind: "clients"|"reviews"|"services"|"products"|"posts"|"gallery"|"heroSlides", item: AnyItem) => {
    setEditingId(item.id); setErr(null); setMsg(null);
    if (kind === "clients") setClientForm({ ...emptyClient, ...item });
    if (kind === "reviews") setReviewForm({ ...emptyReview, ...item });
    if (kind === "services") setServiceForm({ ...emptyService, ...item });
    if (kind === "products") setProductForm({ ...emptyProduct, ...item });
    if (kind === "posts") setPostForm({ ...emptyPost, ...item });
    if (kind === "gallery") setGalleryForm({ ...emptyGallery, ...item });
    if (kind === "heroSlides") setHeroSlideForm({ ...emptyHeroSlide, ...item });
    setModal(kind);
  };
  const closeModal = () => { setModal(null); setEditingId(null); };

  const saveItem = async (kind: "clients"|"reviews"|"services"|"products"|"posts"|"gallery"|"heroSlides", form: AnyItem) => {
    if (kind === "reviews" && !String(form.imageUrl || "").trim()) {
      setErr("Please upload a review screenshot first.");
      return;
    }
    setLoading(true); setErr(null); setMsg(null);
    try {
      const apiKind = kind === "heroSlides" ? "hero-slides" : kind;
      const path = editingId ? `/api/admin/${apiKind}/${editingId}` : `/api/admin/${apiKind}`;
      const method = editingId ? "PUT" : "POST";
      await api(path, { method, body: JSON.stringify(form) });
      setMsg(editingId ? "Updated successfully." : "Created successfully.");
      closeModal();
      await load(kind);
      if (tab === "dashboard") await load("dashboard");
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const deleteItem = async (kind: string, id: string) => {
    if (!confirm("Delete this item?")) return;
    setLoading(true); setErr(null); setMsg(null);
    try {
      const apiKind = kind === "heroSlides" ? "hero-slides" : kind;
      await api(`/api/admin/${apiKind}/${id}`, { method: "DELETE" });
      await load(tab);
      setMsg("Deleted.");
    }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const onUpload = async (file: File, folder: string, cb: (data: any) => void) => {
    setLoading(true); setErr(null);
    try { const data = await uploadFile(file, folder); cb(data); setMsg("Image uploaded."); }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const openContact = (item: AnyItem) => {
    setContactDetail(item);
    setReplySubject(`Re: Your inquiry - ${item.business || item.name || "Niagara Custom"}`);
    setReplyMessage("");
    setErr(null);
    setMsg(null);
  };

  const sendReply = async () => {
    if (!contactDetail) return;
    setLoading(true); setErr(null); setMsg(null);
    try {
      await api(`/api/admin/contacts/${contactDetail.id}/reply`, { method: "POST", body: JSON.stringify({ subject: replySubject, message: replyMessage }) });
      setMsg("Reply sent with Resend.");
      setContactDetail(null);
      setReplyMessage("");
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const nav = [
    { id: "dashboard" as Tab, label: "Dashboard", icon: "▣" },
    { id: "settings" as Tab, label: "Settings", icon: "⚙" },
    { id: "clients" as Tab, label: "Clients", icon: "◌" },
    { id: "reviews" as Tab, label: "Client Reviews", icon: "★" },
    { id: "services" as Tab, label: "Services", icon: "◈" },
    { id: "products" as Tab, label: "Products", icon: "◍" },
    { id: "posts" as Tab, label: "Blog Posts", icon: "✎" },
    { id: "gallery" as Tab, label: "Gallery", icon: "▦" },
    { id: "heroSlides" as Tab, label: "Hero Slider", icon: "▭" },
    { id: "contacts" as Tab, label: "Contacts", icon: "✉" },
  ];

  const titleMap: Record<Tab,string> = { dashboard:"Dashboard", settings:"Site Settings", clients:"Clients", reviews:"Client Reviews", services:"Services", products:"Products", posts:"Blog Posts", gallery:"Gallery", heroSlides:"Hero Slider", contacts:"Contact Messages" };

  return (
    <div className="ad-shell">
      <aside id="ad-sidebar" className={`ad-sidebar${menuOpen ? " is-open" : ""}`}>
        <div className="ad-sidebar__head">
          <div className="ad-brand">
            <div className="ad-brand__logo">
              <img src="/pictures/logo-transparent.png" alt="Niagara Custom Water" className="ad-brand__logo-img" />
            </div>
            <div className="ad-brand__text">
              <div className="ad-brand__name">Niagara</div>
              <div className="ad-brand__sub">Admin Panel</div>
            </div>
          </div>
          <button type="button" className="ad-sidebar__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>

        <div className="ad-sidebar__section">Menu</div>
        <nav className="ad-nav" aria-label="Admin menu">
          {nav.map((n) => (
            <button
              key={n.id}
              className={`ad-nav__item ${tab === n.id ? "is-active" : ""}`}
              onClick={() => { setTab(n.id); setErr(null); setMsg(null); setMenuOpen(false); }}
            >
              <span className="ad-nav__icon">{n.icon}</span>
              <span className="ad-nav__label">{n.label}</span>
              {n.id === "contacts" && contacts.length > 0 ? <span className="ad-nav__badge">{contacts.length}</span> : null}
            </button>
          ))}
        </nav>

        <div className="ad-sidebar__foot">
          <a className="ad-nav__item ad-nav__item--link" href="/" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            <span className="ad-nav__icon">↗</span><span className="ad-nav__label">View Website</span>
          </a>
          <button className="ad-nav__item ad-nav__item--logout" onClick={logout}>
            <span className="ad-nav__icon">↪</span><span className="ad-nav__label">Logout</span>
          </button>
        </div>
      </aside>

      <button
        type="button"
        className={`ad-overlay${menuOpen ? " is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}
      />

      <div className="ad-body">
        <header className="ad-topbar">
          <div className="ad-topbar__left">
            <button
              type="button"
              className="ad-menu-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="ad-sidebar"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
              <span />
            </button>
            <div>
              <p className="ad-topbar__eyebrow">Niagara Custom Water</p>
              <h1 className="ad-topbar__title">{titleMap[tab]}</h1>
            </div>
          </div>
          <div className="ad-topbar__right">
            {loading ? <span className="ad-status ad-status--loading">Loading...</span> : <span className="ad-status ad-status--ok">Ready</span>}
          </div>
        </header>

        <main className="ad-main">

        {msg ? <div className="ad-alert ad-alert--ok">{msg}</div> : null}
        {err ? <div className="ad-alert ad-alert--err">{err}</div> : null}

        {tab === "dashboard" && (
          <div className="ad-stack">
            <div className="ad-welcome">
              <div>
                <p className="ad-welcome__eyebrow">Welcome back</p>
                <h2 className="ad-welcome__title">Your website overview</h2>
                <p className="ad-welcome__text">Manage your content, images, and customer inquiries from here. Use the menu on the left to open each section.</p>
              </div>
              <div className="ad-welcome__date">{new Date().toLocaleDateString("en-GB", { weekday:"long", day:"numeric", month:"long", year:"numeric" })}</div>
            </div>

            <div className="ad-stats">
              {stats.map((s) => (
                <button key={s.label} className={`ad-stat ad-stat--${s.tone}`} onClick={() => setTab(s.tab)}>
                  <div className="ad-stat__label">{s.label}</div>
                  <div className="ad-stat__value">{s.value}</div>
                  <div className="ad-stat__hint">View all →</div>
                </button>
              ))}
            </div>

            <div className="ad-grid-2">
              <div className="ad-panel">
                <div className="ad-panel__head"><h3>Recent contact messages</h3><button className="ad-link" onClick={() => setTab("contacts")}>See all</button></div>
                {contacts.slice(0,5).map((c) => (
                  <div className="ad-list-row" key={c.id}>
                    <div className="ad-list-row__avatar">{String(c.name||"?").charAt(0).toUpperCase()}</div>
                    <div className="ad-list-row__body">
                      <div className="ad-list-row__title">{c.name} <span className="ad-muted">· {c.business}</span></div>
                      <div className="ad-list-row__sub">{c.email}{c.phone ? ` · ${c.phone}` : ""}</div>
                    </div>
                    <div className="ad-list-row__meta">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : ""}</div>
                  </div>
                ))}
                {contacts.length === 0 ? <p className="ad-empty">No messages yet.</p> : null}
              </div>

              <div className="ad-panel">
                <div className="ad-panel__head"><h3>Quick actions</h3></div>
                <div className="ad-quick">
                  <button className="ad-quick__btn" onClick={() => { setTab("clients"); openCreate("clients"); }}><span>+</span>Add client</button>
                  <button className="ad-quick__btn" onClick={() => { setTab("reviews"); openCreate("reviews"); }}><span>+</span>Add review screenshot</button>
                  <button className="ad-quick__btn" onClick={() => { setTab("services"); openCreate("services"); }}><span>+</span>Add service</button>
                  <button className="ad-quick__btn" onClick={() => { setTab("products"); openCreate("products"); }}><span>+</span>Add product</button>
                  <button className="ad-quick__btn" onClick={() => { setTab("posts"); openCreate("posts"); }}><span>+</span>Add blog post</button>
                  <button className="ad-quick__btn" onClick={() => { setTab("gallery"); openCreate("gallery"); }}><span>+</span>Add gallery image</button>
                  <button className="ad-quick__btn" onClick={() => setTab("settings")}><span>⚙</span>Site settings</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><h3>General settings</h3><button className="ad-btn ad-btn--primary" onClick={saveSettings} disabled={loading}>{loading ? "Saving..." : "Save settings"}</button></div>
            <div className="ad-form-grid">
              <Field label="WhatsApp number (display)"><Input value={settings.whatsappNumber || ""} onChange={e => setSettings({ ...settings, whatsappNumber: e.target.value })} /></Field>
              <Field label="WhatsApp number (international)"><Input value={settings.whatsappNumberIntl || ""} onChange={e => setSettings({ ...settings, whatsappNumberIntl: e.target.value })} placeholder="+880..." /></Field>
              <Field label="Phone (display)"><Input value={settings.phone || ""} onChange={e => setSettings({ ...settings, phone: e.target.value })} /></Field>
              <Field label="Phone (international)"><Input value={settings.phoneIntl || ""} onChange={e => setSettings({ ...settings, phoneIntl: e.target.value })} /></Field>
              <Field label="Contact email"><Input value={settings.contactEmail || ""} onChange={e => setSettings({ ...settings, contactEmail: e.target.value })} /></Field>
              <Field label="Logo URL"><Input value={settings.logoUrl || ""} onChange={e => setSettings({ ...settings, logoUrl: e.target.value })} /></Field>
              <Field label="Address (English)"><TextArea value={settings.addressEn || ""} onChange={e => setSettings({ ...settings, addressEn: e.target.value })} /></Field>
              <Field label="Address (Bangla)"><TextArea value={settings.addressBn || ""} onChange={e => setSettings({ ...settings, addressBn: e.target.value })} /></Field>
              <Field label="Upload logo">
                <input className="ad-input" type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/logo", (d) => setSettings({ ...settings, logoUrl: d.url, logoPublicId: d.publicId })); }} />
              </Field>
              <div className="ad-field"><span>Logo preview</span>
                <div className="ad-logo-preview">{settings.logoUrl ? <img src={settings.logoUrl} alt="Logo" /> : <span className="ad-muted">No logo uploaded</span>}</div>
              </div>
            </div>
          </div>
        )}

        {tab === "clients" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Client stories</h3><p className="ad-muted">Manage client images, names, titles, feedback, and details.</p></div><button className="ad-btn ad-btn--primary" onClick={() => openCreate("clients")}>+ Add client</button></div>
            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead><tr><th>Client</th><th>Sector</th><th>Feedback</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {clients.map((item) => (
                    <tr key={item.id}>
                      <td><div className="ad-person"><div className="ad-person__img">{item.imageUrl ? <img src={item.imageUrl} alt="" /> : null}</div><div><div className="ad-person__name">{item.nameEn}</div><div className="ad-muted">{item.slug}</div></div></div></td>
                      <td>{item.sectorEn}</td>
                      <td className="ad-clip">{item.feedbackEn}</td>
                      <td><span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span></td>
                      <td><div className="ad-actions"><button className="ad-btn ad-btn--sm" onClick={() => openEdit("clients", item)}>Edit</button><button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("clients", item.id)}>Delete</button></div></td>
                    </tr>
                  ))}
                  {clients.length === 0 ? <tr><td colSpan={5} className="ad-empty">No clients yet.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Client review screenshots</h3><p className="ad-muted">Upload review screenshots only. These appear in the homepage carousel just before the FAQ section (4 per row).</p></div><button className="ad-btn ad-btn--primary" onClick={() => openCreate("reviews")}>+ Add review screenshot</button></div>
            <div className="ad-cards ad-cards--gallery">
              {reviews.map((item) => (
                <div className="ad-card" key={item.id}>
                  <div className="ad-card__img">{item.imageUrl ? <img src={item.imageUrl} alt="" /> : <div className="ad-empty">No screenshot</div>}</div>
                  <div className="ad-card__body">
                    <div className="ad-card__top"><h4>Review screenshot</h4><span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span></div>
                    <p className="ad-muted">Sort: {item.sortOrder ?? 0}</p>
                    <div className="ad-actions"><button className="ad-btn ad-btn--sm" onClick={() => openEdit("reviews", item)}>Edit</button><button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("reviews", item.id)}>Delete</button></div>
                  </div>
                </div>
              ))}
              {reviews.length === 0 ? <p className="ad-empty">No review screenshots yet.</p> : null}
            </div>
          </div>
        )}

        {tab === "services" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Services</h3><p className="ad-muted">"Water branding for every table" section items.</p></div><button className="ad-btn ad-btn--primary" onClick={() => openCreate("services")}>+ Add service</button></div>
            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead><tr><th>#</th><th>Title</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {services.map((item) => (
                    <tr key={item.id}>
                      <td><span className="ad-num">{item.number}</span></td>
                      <td><div className="ad-person__name">{item.titleEn}</div><div className="ad-muted">{item.titleBn}</div></td>
                      <td className="ad-clip">{item.descriptionEn}</td>
                      <td><span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span></td>
                      <td><div className="ad-actions"><button className="ad-btn ad-btn--sm" onClick={() => openEdit("services", item)}>Edit</button><button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("services", item.id)}>Delete</button></div></td>
                    </tr>
                  ))}
                  {services.length === 0 ? <tr><td colSpan={5} className="ad-empty">No services yet.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "products" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Products</h3><p className="ad-muted">"Bottles that match your brand mood" section items.</p></div><button className="ad-btn ad-btn--primary" onClick={() => openCreate("products")}>+ Add product</button></div>
            <div className="ad-cards">
              {products.map((item) => (
                <div className="ad-card" key={item.id}>
                  <div className="ad-card__img">{item.imageUrl ? <img src={item.imageUrl} alt="" /> : <div className="ad-empty">No image</div>}</div>
                  <div className="ad-card__body">
                    <div className="ad-card__top"><h4>{item.titleEn}</h4><span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span></div>
                    <p className="ad-muted">{item.noteEn}</p>
                    <div className="ad-actions"><button className="ad-btn ad-btn--sm" onClick={() => openEdit("products", item)}>Edit</button><button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("products", item.id)}>Delete</button></div>
                  </div>
                </div>
              ))}
              {products.length === 0 ? <p className="ad-empty">No products yet.</p> : null}
            </div>
          </div>
        )}

        {tab === "posts" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Blog posts</h3><p className="ad-muted">"Built for businesses that care about details" section. Each opens as /blog/[slug].</p></div><button className="ad-btn ad-btn--primary" onClick={() => openCreate("posts")}>+ Add post</button></div>
            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead><tr><th>Post</th><th>Slug</th><th>Excerpt</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {posts.map((item) => (
                    <tr key={item.id}>
                      <td><div className="ad-person"><div className="ad-person__img ad-person__img--wide">{item.imageUrl ? <img src={item.imageUrl} alt="" /> : null}</div><div className="ad-person__name">{item.titleEn}</div></div></td>
                      <td><span className="ad-pill ad-pill--gray">/blog/{item.slug}</span></td>
                      <td className="ad-clip">{item.excerptEn}</td>
                      <td><span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span></td>
                      <td><div className="ad-actions"><button className="ad-btn ad-btn--sm" onClick={() => openEdit("posts", item)}>Edit</button><button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("posts", item.id)}>Delete</button></div></td>
                    </tr>
                  ))}
                  {posts.length === 0 ? <tr><td colSpan={5} className="ad-empty">No posts yet.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "gallery" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Gallery</h3><p className="ad-muted">Manage gallery images shown on the website.</p></div><button className="ad-btn ad-btn--primary" onClick={() => openCreate("gallery")}>+ Add image</button></div>
            <div className="ad-cards ad-cards--gallery">
              {gallery.map((item) => (
                <div className="ad-card" key={item.id}>
                  <div className="ad-card__img">{item.src ? <img src={item.src} alt="" /> : <div className="ad-empty">No image</div>}</div>
                  <div className="ad-card__body">
                    <div className="ad-card__top"><h4>{item.titleEn || "Untitled"}</h4><span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span></div>
                    <p className="ad-muted ad-clip">{item.captionEn}</p>
                    <div className="ad-actions"><button className="ad-btn ad-btn--sm" onClick={() => openEdit("gallery", item)}>Edit</button><button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("gallery", item.id)}>Delete</button></div>
                  </div>
                </div>
              ))}
              {gallery.length === 0 ? <p className="ad-empty">No gallery images yet.</p> : null}
            </div>
          </div>
        )}

        {tab === "heroSlides" && (() => {
          const heroMode = settings.heroMode === "images" ? "images" : "video";
          const videoUrl = settings.heroVideoUrl || "/videos/niagrawaterfall.mp4";
          return (
          <div className="ad-hero-page">
            <div className="ad-hero-page__banner">
              <div>
                <p className="ad-hero-page__eyebrow">Homepage hero studio</p>
                <h2>Hero Slider</h2>
                <p className="ad-hero-page__banner-text">Pick one hero experience for your homepage — a single video or a rotating image collection.</p>
              </div>
              <div className="ad-hero-page__status">
                <span className="ad-hero-page__status-dot" />
                {heroMode === "video" ? "Video mode active" : "Image slider active"}
              </div>
            </div>

            <div className="ad-hero-tabs" role="tablist" aria-label="Hero slider type">
              <button
                type="button"
                role="tab"
                aria-selected={heroMode === "video"}
                className={`ad-hero-tab${heroMode === "video" ? " is-active" : ""}`}
                onClick={() => heroMode !== "video" && saveHeroSettings({ heroMode: "video" })}
              >
                <span className="ad-hero-tab__icon">▶</span>
                <span className="ad-hero-tab__text"><strong>Hero Video</strong><small>One uploaded video</small></span>
                {heroMode === "video" ? <span className="ad-hero-tab__check">Active</span> : null}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroMode === "images"}
                className={`ad-hero-tab${heroMode === "images" ? " is-active" : ""}`}
                onClick={() => heroMode !== "images" && saveHeroSettings({ heroMode: "images" })}
              >
                <span className="ad-hero-tab__icon">▦</span>
                <span className="ad-hero-tab__text"><strong>Image Slider</strong><small>{heroSlides.length} slide{heroSlides.length === 1 ? "" : "s"} in collection</small></span>
                {heroMode === "images" ? <span className="ad-hero-tab__check">Active</span> : null}
              </button>
            </div>

            {heroMode === "video" ? (
              <section className="ad-hero-view ad-hero-view--video" role="tabpanel">
                <div className="ad-hero-view__head">
                  <div>
                    <p className="ad-hero-page__eyebrow">Video mode</p>
                    <h3>{settings.heroVideoUrl ? "Your uploaded hero video" : "Default hero video"}</h3>
                    <p className="ad-muted">This is the only video shown on the homepage hero in Video mode. Upload a new one or paste a hosted URL to replace it.</p>
                  </div>
                  <span className={`ad-pill ${settings.heroVideoUrl ? "ad-pill--green" : "ad-pill--gray"}`}>{settings.heroVideoUrl ? "Custom video" : "Site default"}</span>
                </div>

                <div className="ad-hero-stage">
                  <video key={videoUrl} src={videoUrl} poster="/pictures/herobg.png" controls playsInline preload="metadata" className="ad-hero-stage__video" />
                </div>

                <div className="ad-hero-video-tools">
                  <div className="ad-hero-tool">
                    <span className="ad-hero-tool__label">Upload / replace video</span>
                    <input className="ad-input" type="file" accept="video/mp4,video/webm,video/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) onHeroVideoUpload(f); e.target.value = ""; }} />
                    <p className="ad-muted">MP4 or WebM, stored in Cloudinary (niagara-custom/hero).</p>
                  </div>
                  <div className="ad-hero-tool">
                    <span className="ad-hero-tool__label">Or use a hosted video URL</span>
                    <input className="ad-input" placeholder="https://.../hero-video.mp4" value={settings.heroVideoUrl || ""} onChange={(e) => setSettings({ ...settings, heroVideoUrl: e.target.value })} />
                    <div className="ad-actions" style={{ marginTop: ".75rem" }}>
                      <button className="ad-btn ad-btn--primary" onClick={() => saveHeroSettings({})} disabled={loading}>{loading ? "Saving..." : "Save hero video"}</button>
                      {settings.heroVideoUrl ? <button className="ad-btn ad-btn--danger" onClick={() => saveHeroSettings({ heroVideoUrl: "", heroVideoPublicId: "" })} disabled={loading}>Remove video</button> : null}
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              <section className="ad-hero-view ad-hero-view--images" role="tabpanel">
                <div className="ad-hero-view__head">
                  <div>
                    <p className="ad-hero-page__eyebrow">Image slider mode</p>
                    <h3>Slide collection</h3>
                    <p className="ad-muted">These cards rotate on the homepage hero. Use sort order to control the sequence.</p>
                  </div>
                  <button className="ad-btn ad-btn--primary" onClick={() => openCreate("heroSlides")}>+ Add image slide</button>
                </div>

                <div className="ad-hero-slide-grid">
                  {heroSlides.map((item, i) => (
                    <article className="ad-hero-slide-card" key={item.id}>
                      <div className="ad-hero-slide-card__media">
                        {item.imageUrl ? <img src={item.imageUrl} alt={item.altEn || ""} /> : <div className="ad-empty">No image</div>}
                        <span className="ad-hero-slide-card__index">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <div className="ad-hero-slide-card__body">
                        <div className="ad-hero-slide-card__top">
                          <h4>{item.altEn || `Hero slide ${i + 1}`}</h4>
                          <span className={`ad-pill ${item.active ? "ad-pill--green" : "ad-pill--gray"}`}>{item.active ? "Active" : "Hidden"}</span>
                        </div>
                        <p className="ad-muted">Sort: {item.sortOrder ?? 0}{item.altBn ? ` · ${item.altBn}` : ""}</p>
                        <div className="ad-actions">
                          <button className="ad-btn ad-btn--sm" onClick={() => openEdit("heroSlides", item)}>Edit</button>
                          <button className="ad-btn ad-btn--sm ad-btn--danger" onClick={() => deleteItem("heroSlides", item.id)}>Delete</button>
                        </div>
                      </div>
                    </article>
                  ))}
                  {heroSlides.length === 0 ? (
                    <div className="ad-hero-slides-empty">
                      <span className="ad-hero-slides-empty__icon">▦</span>
                      <h4>No image slides yet</h4>
                      <p className="ad-muted">Add your first hero image slide to build the collection. Until then, the homepage falls back to the hero video.</p>
                      <button className="ad-btn ad-btn--primary" onClick={() => openCreate("heroSlides")}>+ Add image slide</button>
                    </div>
                  ) : null}
                </div>
              </section>
            )}
          </div>
          );
        })()}

        {tab === "contacts" && (
          <div className="ad-panel">
            <div className="ad-panel__head"><div><h3>Contact submissions</h3><p className="ad-muted">Click a message to view details and reply by email.</p></div></div>
            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead><tr><th>Date</th><th>Name</th><th>Business</th><th>Contact</th><th>Message</th></tr></thead>
                <tbody>
                  {contacts.map((item) => (
                    <tr key={item.id} className="ad-row-click" onClick={() => openContact(item)} tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") openContact(item); }}>
                      <td className="ad-muted">{item.createdAt ? new Date(item.createdAt).toLocaleString() : "-"}</td>
                      <td><div className="ad-person__name">{item.name}</div></td>
                      <td>{item.business}</td>
                      <td><div>{item.email}</div><div className="ad-muted">{item.phone || "-"}</div></td>
                      <td><div className="ad-clip" style={{ whiteSpace: "pre-wrap" }}>{item.message || "-"}</div></td>
                    </tr>
                  ))}
                  {contacts.length === 0 ? <tr><td colSpan={5} className="ad-empty">No submissions yet.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {contactDetail && (
        <div className="ad-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) setContactDetail(null); }}>
          <div className="ad-modal__panel" role="dialog" aria-modal="true">
            <div className="ad-modal__head">
              <div>
                <p className="ad-topbar__eyebrow">Contact message</p>
                <h2>{contactDetail.name}</h2>
              </div>
              <button className="ad-modal__close" onClick={() => setContactDetail(null)} aria-label="Close">×</button>
            </div>
            <div className="ad-modal__body">
              <div className="ad-contact-detail">
                <div><strong>Business</strong><span>{contactDetail.business || "-"}</span></div>
                <div><strong>Email</strong><a href={`mailto:${contactDetail.email}`}>{contactDetail.email || "-"}</a></div>
                <div><strong>Phone</strong><span>{contactDetail.phone || "-"}</span></div>
                <div><strong>Received</strong><span>{contactDetail.createdAt ? new Date(contactDetail.createdAt).toLocaleString() : "-"}</span></div>
              </div>
              <div className="ad-contact-message">
                <strong>Message</strong>
                <p>{contactDetail.message || "-"}</p>
              </div>
              <div className="ad-form-grid" style={{ marginTop: "1rem" }}>
                <Field label="Reply subject"><Input value={replySubject} onChange={(e) => setReplySubject(e.target.value)} /></Field>
                <div />
              </div>
              <label className="ad-field" style={{ marginTop: "1rem" }}>
                <span>Reply message</span>
                <TextArea value={replyMessage} onChange={(e) => setReplyMessage(e.target.value)} placeholder="Type your reply to this customer..." />
              </label>
            </div>
            <div className="ad-modal__foot">
              <button className="ad-btn" onClick={() => setContactDetail(null)}>Close</button>
              <button className="ad-btn ad-btn--primary" disabled={loading || !replySubject.trim() || !replyMessage.trim() || !contactDetail.email} onClick={sendReply}>{loading ? "Sending..." : "Send reply via Resend"}</button>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div className="ad-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
          <div className="ad-modal__panel" role="dialog" aria-modal="true">
            <div className="ad-modal__head">
              <div>
                <p className="ad-topbar__eyebrow">{editingId ? "Edit" : "Create new"}</p>
                <h2>{editingId ? "Edit" : "Add"} {modal === "posts" ? "blog post" : modal === "gallery" ? "gallery image" : modal === "heroSlides" ? "hero slide" : modal === "reviews" ? "review screenshot" : modal.slice(0,-1)}</h2>
              </div>
              <button className="ad-modal__close" onClick={closeModal} aria-label="Close">×</button>
            </div>

            <div className="ad-modal__body">
              {modal === "clients" && (
                <div className="ad-form-grid">
                  <Field label="Slug / ID"><Input value={clientForm.slug} onChange={e => setClientForm({ ...clientForm, slug: e.target.value })} /></Field>
                  <Field label="Sort order"><Input type="number" value={clientForm.sortOrder} onChange={e => setClientForm({ ...clientForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Name (EN)"><Input value={clientForm.nameEn} onChange={e => setClientForm({ ...clientForm, nameEn: e.target.value })} /></Field>
                  <Field label="Name (BN)"><Input value={clientForm.nameBn} onChange={e => setClientForm({ ...clientForm, nameBn: e.target.value })} /></Field>
                  <Field label="Sector (EN)"><Input value={clientForm.sectorEn} onChange={e => setClientForm({ ...clientForm, sectorEn: e.target.value })} /></Field>
                  <Field label="Sector (BN)"><Input value={clientForm.sectorBn} onChange={e => setClientForm({ ...clientForm, sectorBn: e.target.value })} /></Field>
                  <Field label="Project (EN)"><Input value={clientForm.projectEn} onChange={e => setClientForm({ ...clientForm, projectEn: e.target.value })} /></Field>
                  <Field label="Project (BN)"><Input value={clientForm.projectBn} onChange={e => setClientForm({ ...clientForm, projectBn: e.target.value })} /></Field>
                  <Field label="Label style (EN)"><Input value={clientForm.labelEn} onChange={e => setClientForm({ ...clientForm, labelEn: e.target.value })} /></Field>
                  <Field label="Label style (BN)"><Input value={clientForm.labelBn} onChange={e => setClientForm({ ...clientForm, labelBn: e.target.value })} /></Field>
                  <Field label="Feedback (EN)"><TextArea value={clientForm.feedbackEn} onChange={e => setClientForm({ ...clientForm, feedbackEn: e.target.value })} /></Field>
                  <Field label="Feedback (BN)"><TextArea value={clientForm.feedbackBn} onChange={e => setClientForm({ ...clientForm, feedbackBn: e.target.value })} /></Field>
                  <Field label="Detail (EN)"><TextArea value={clientForm.detailEn} onChange={e => setClientForm({ ...clientForm, detailEn: e.target.value })} /></Field>
                  <Field label="Detail (BN)"><TextArea value={clientForm.detailBn} onChange={e => setClientForm({ ...clientForm, detailBn: e.target.value })} /></Field>
                  <Field label="Image URL"><Input value={clientForm.imageUrl} onChange={e => setClientForm({ ...clientForm, imageUrl: e.target.value })} /></Field>
                  <Field label="Upload image"><input className="ad-input" type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/clients", (d) => setClientForm({ ...clientForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                  <Field label="Active"><Select value={clientForm.active ? "1" : "0"} onChange={e => setClientForm({ ...clientForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                  <div className="ad-field"><span>Preview</span><div className="ad-logo-preview">{clientForm.imageUrl ? <img src={clientForm.imageUrl} alt="" /> : <span className="ad-muted">No image</span>}</div></div>
                </div>
              )}

              {modal === "reviews" && (
                <div className="ad-form-grid">
                  <Field label="Upload review screenshot">
                    <input
                      className="ad-input"
                      type="file"
                      accept="image/*"
                      onChange={e => {
                        const f = e.target.files?.[0];
                        if (f) onUpload(f, "niagara-custom/reviews", (d) => setReviewForm({ ...reviewForm, imageUrl: d.url, publicId: d.publicId }));
                        e.target.value = "";
                      }}
                    />
                  </Field>
                  <Field label="Sort order"><Input type="number" value={reviewForm.sortOrder} onChange={e => setReviewForm({ ...reviewForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Active"><Select value={reviewForm.active ? "1" : "0"} onChange={e => setReviewForm({ ...reviewForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                  <div className="ad-field ad-field--full"><span>Screenshot preview</span><div className="ad-logo-preview">{reviewForm.imageUrl ? <img src={reviewForm.imageUrl} alt="" /> : <span className="ad-muted">Upload a screenshot to preview</span>}</div></div>
                </div>
              )}

              {modal === "services" && (
                <div className="ad-form-grid">
                  <Field label="Number (e.g. 01)"><Input value={serviceForm.number} onChange={e => setServiceForm({ ...serviceForm, number: e.target.value })} /></Field>
                  <Field label="Sort order"><Input type="number" value={serviceForm.sortOrder} onChange={e => setServiceForm({ ...serviceForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Title (EN)"><Input value={serviceForm.titleEn} onChange={e => setServiceForm({ ...serviceForm, titleEn: e.target.value })} /></Field>
                  <Field label="Title (BN)"><Input value={serviceForm.titleBn} onChange={e => setServiceForm({ ...serviceForm, titleBn: e.target.value })} /></Field>
                  <Field label="Description (EN)"><TextArea value={serviceForm.descriptionEn} onChange={e => setServiceForm({ ...serviceForm, descriptionEn: e.target.value })} /></Field>
                  <Field label="Description (BN)"><TextArea value={serviceForm.descriptionBn} onChange={e => setServiceForm({ ...serviceForm, descriptionBn: e.target.value })} /></Field>
                  <Field label="Active"><Select value={serviceForm.active ? "1" : "0"} onChange={e => setServiceForm({ ...serviceForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                </div>
              )}

              {modal === "products" && (
                <div className="ad-form-grid">
                  <Field label="Title (EN)"><Input value={productForm.titleEn} onChange={e => setProductForm({ ...productForm, titleEn: e.target.value })} /></Field>
                  <Field label="Title (BN)"><Input value={productForm.titleBn} onChange={e => setProductForm({ ...productForm, titleBn: e.target.value })} /></Field>
                  <Field label="Note (EN)"><TextArea value={productForm.noteEn} onChange={e => setProductForm({ ...productForm, noteEn: e.target.value })} /></Field>
                  <Field label="Note (BN)"><TextArea value={productForm.noteBn} onChange={e => setProductForm({ ...productForm, noteBn: e.target.value })} /></Field>
                  <Field label="Accent"><Select value={productForm.accent} onChange={e => setProductForm({ ...productForm, accent: e.target.value })}><option value="blue">blue</option><option value="gold">gold</option><option value="mint">mint</option></Select></Field>
                  <Field label="Sort order"><Input type="number" value={productForm.sortOrder} onChange={e => setProductForm({ ...productForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Image URL"><Input value={productForm.imageUrl} onChange={e => setProductForm({ ...productForm, imageUrl: e.target.value })} /></Field>
                  <Field label="Upload image"><input className="ad-input" type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/products", (d) => setProductForm({ ...productForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                  <Field label="Active"><Select value={productForm.active ? "1" : "0"} onChange={e => setProductForm({ ...productForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                  <div className="ad-field"><span>Preview</span><div className="ad-logo-preview">{productForm.imageUrl ? <img src={productForm.imageUrl} alt="" /> : <span className="ad-muted">No image</span>}</div></div>
                </div>
              )}

              {modal === "posts" && (
                <div className="ad-form-grid">
                  <Field label="Slug (e.g. restaurants)"><Input value={postForm.slug} onChange={e => setPostForm({ ...postForm, slug: e.target.value })} /></Field>
                  <Field label="Sort order"><Input type="number" value={postForm.sortOrder} onChange={e => setPostForm({ ...postForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Title (EN)"><Input value={postForm.titleEn} onChange={e => setPostForm({ ...postForm, titleEn: e.target.value })} /></Field>
                  <Field label="Title (BN)"><Input value={postForm.titleBn} onChange={e => setPostForm({ ...postForm, titleBn: e.target.value })} /></Field>
                  <Field label="Excerpt (EN)"><TextArea value={postForm.excerptEn} onChange={e => setPostForm({ ...postForm, excerptEn: e.target.value })} /></Field>
                  <Field label="Excerpt (BN)"><TextArea value={postForm.excerptBn} onChange={e => setPostForm({ ...postForm, excerptBn: e.target.value })} /></Field>
                  <Field label="Body (EN)"><TextArea style={{ minHeight: 180 }} value={postForm.bodyEn} onChange={e => setPostForm({ ...postForm, bodyEn: e.target.value })} /></Field>
                  <Field label="Body (BN)"><TextArea style={{ minHeight: 180 }} value={postForm.bodyBn} onChange={e => setPostForm({ ...postForm, bodyBn: e.target.value })} /></Field>
                  <Field label="Image URL"><Input value={postForm.imageUrl} onChange={e => setPostForm({ ...postForm, imageUrl: e.target.value })} /></Field>
                  <Field label="Upload image"><input className="ad-input" type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/posts", (d) => setPostForm({ ...postForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                  <Field label="Active"><Select value={postForm.active ? "1" : "0"} onChange={e => setPostForm({ ...postForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                  <div className="ad-field"><span>Preview</span><div className="ad-logo-preview">{postForm.imageUrl ? <img src={postForm.imageUrl} alt="" /> : <span className="ad-muted">No image</span>}</div></div>
                </div>
              )}

              {modal === "gallery" && (
                <div className="ad-form-grid">
                  <Field label="Title (EN)"><Input value={galleryForm.titleEn} onChange={e => setGalleryForm({ ...galleryForm, titleEn: e.target.value })} /></Field>
                  <Field label="Title (BN)"><Input value={galleryForm.titleBn} onChange={e => setGalleryForm({ ...galleryForm, titleBn: e.target.value })} /></Field>
                  <Field label="Alt (EN)"><Input value={galleryForm.altEn} onChange={e => setGalleryForm({ ...galleryForm, altEn: e.target.value })} /></Field>
                  <Field label="Alt (BN)"><Input value={galleryForm.altBn} onChange={e => setGalleryForm({ ...galleryForm, altBn: e.target.value })} /></Field>
                  <Field label="Caption (EN)"><TextArea value={galleryForm.captionEn} onChange={e => setGalleryForm({ ...galleryForm, captionEn: e.target.value })} /></Field>
                  <Field label="Caption (BN)"><TextArea value={galleryForm.captionBn} onChange={e => setGalleryForm({ ...galleryForm, captionBn: e.target.value })} /></Field>
                  <Field label="Sort order"><Input type="number" value={galleryForm.sortOrder} onChange={e => setGalleryForm({ ...galleryForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Active"><Select value={galleryForm.active ? "1" : "0"} onChange={e => setGalleryForm({ ...galleryForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                  <Field label="Image URL"><Input value={galleryForm.src} onChange={e => setGalleryForm({ ...galleryForm, src: e.target.value })} /></Field>
                  <Field label="Upload image"><input className="ad-input" type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/gallery", (d) => setGalleryForm({ ...galleryForm, src: d.url, publicId: d.publicId, width: d.width || 1200, height: d.height || 1600 })); }} /></Field>
                  <div className="ad-field"><span>Preview</span><div className="ad-logo-preview">{galleryForm.src ? <img src={galleryForm.src} alt="" /> : <span className="ad-muted">No image</span>}</div></div>
                </div>
              )}

              {modal === "heroSlides" && (
                <div className="ad-form-grid">
                  <Field label="Sort order"><Input type="number" value={heroSlideForm.sortOrder} onChange={e => setHeroSlideForm({ ...heroSlideForm, sortOrder: Number(e.target.value) })} /></Field>
                  <Field label="Active"><Select value={heroSlideForm.active ? "1" : "0"} onChange={e => setHeroSlideForm({ ...heroSlideForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></Select></Field>
                  <Field label="Alt text (English)"><Input value={heroSlideForm.altEn} onChange={e => setHeroSlideForm({ ...heroSlideForm, altEn: e.target.value })} /></Field>
                  <Field label="Alt text (Bangla)"><Input value={heroSlideForm.altBn} onChange={e => setHeroSlideForm({ ...heroSlideForm, altBn: e.target.value })} /></Field>
                  <Field label="Image URL"><Input value={heroSlideForm.imageUrl} onChange={e => setHeroSlideForm({ ...heroSlideForm, imageUrl: e.target.value })} /></Field>
                  <Field label="Upload image"><input className="ad-input" type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/hero", (d) => setHeroSlideForm({ ...heroSlideForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                  <div className="ad-field ad-field--full"><span>Preview</span><div className="ad-logo-preview">{heroSlideForm.imageUrl ? <img src={heroSlideForm.imageUrl} alt="" /> : <span className="ad-muted">No image</span>}</div></div>
                </div>
              )}
            </div>

            <div className="ad-modal__foot">
              <button className="ad-btn" onClick={closeModal}>Cancel</button>
              <button className="ad-btn ad-btn--primary" disabled={loading} onClick={() => {
                if (modal === "clients") saveItem("clients", clientForm);
                if (modal === "reviews") saveItem("reviews", reviewForm);
                if (modal === "services") saveItem("services", serviceForm);
                if (modal === "products") saveItem("products", productForm);
                if (modal === "posts") saveItem("posts", postForm);
                if (modal === "gallery") saveItem("gallery", galleryForm);
                if (modal === "heroSlides") saveItem("heroSlides", heroSlideForm);
              }}>{loading ? "Saving..." : (editingId ? "Save changes" : "Create")}</button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
