"use client";

import { useEffect, useState } from "react";

type Tab = "settings" | "clients" | "services" | "products" | "posts" | "gallery" | "contacts";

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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label><span>{label}</span>{children}</label>;
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} />;
}
function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} />;
}

const emptyClient = { slug:"", imageUrl:"", publicId:"", sortOrder:0, active:true, nameEn:"", nameBn:"", sectorEn:"", sectorBn:"", projectEn:"", projectBn:"", labelEn:"", labelBn:"", feedbackEn:"", feedbackBn:"", detailEn:"", detailBn:"" };
const emptyService = { number:"", sortOrder:0, active:true, titleEn:"", titleBn:"", descriptionEn:"", descriptionBn:"", imageUrl:"", publicId:"" };
const emptyProduct = { sortOrder:0, active:true, titleEn:"", titleBn:"", noteEn:"", noteBn:"", imageUrl:"", publicId:"", accent:"blue" };
const emptyPost = { slug:"", sortOrder:0, active:true, imageUrl:"", publicId:"", titleEn:"", titleBn:"", excerptEn:"", excerptBn:"", bodyEn:"", bodyBn:"" };
const emptyGallery = { sortOrder:0, active:true, src:"", publicId:"", altEn:"", altBn:"", titleEn:"", titleBn:"", captionEn:"", captionBn:"", width:1200, height:1600 };

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("settings");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const [settings, setSettings] = useState<AnyItem>({ logoUrl:"", logoPublicId:"", whatsappNumber:"01740813738", whatsappNumberIntl:"+8801740813738", phone:"01740813738", phoneIntl:"+8801740813738", addressEn:"", addressBn:"", contactEmail:"contact@niagaracustombd.com" });
  const [clients, setClients] = useState<AnyItem[]>([]);
  const [services, setServices] = useState<AnyItem[]>([]);
  const [products, setProducts] = useState<AnyItem[]>([]);
  const [posts, setPosts] = useState<AnyItem[]>([]);
  const [gallery, setGallery] = useState<AnyItem[]>([]);
  const [contacts, setContacts] = useState<AnyItem[]>([]);

  const [clientForm, setClientForm] = useState<AnyItem>(emptyClient);
  const [serviceForm, setServiceForm] = useState<AnyItem>(emptyService);
  const [productForm, setProductForm] = useState<AnyItem>(emptyProduct);
  const [postForm, setPostForm] = useState<AnyItem>(emptyPost);
  const [galleryForm, setGalleryForm] = useState<AnyItem>(emptyGallery);
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = async (t: Tab = tab) => {
    setLoading(true); setErr(null);
    try {
      if (t === "settings") { const d = await api("/api/admin/settings"); if (d.settings) setSettings(d.settings); }
      if (t === "clients") { const d = await api("/api/admin/clients"); setClients(d.items || []); }
      if (t === "services") { const d = await api("/api/admin/services"); setServices(d.items || []); }
      if (t === "products") { const d = await api("/api/admin/products"); setProducts(d.items || []); }
      if (t === "posts") { const d = await api("/api/admin/posts"); setPosts(d.items || []); }
      if (t === "gallery") { const d = await api("/api/admin/gallery"); setGallery(d.items || []); }
      if (t === "contacts") { const d = await api("/api/admin/contacts"); setContacts(d.items || []); }
    } catch (e: any) { setErr(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(tab); }, [tab]);

  const saveSettings = async () => {
    setLoading(true); setErr(null); setMsg(null);
    try { await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(settings) }); setMsg("Settings saved."); }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const logout = async () => { await fetch("/api/admin/logout", { method: "POST" }); window.location.href = "/admin/login"; };

  const saveItem = async (kind: "clients"|"services"|"products"|"posts"|"gallery", form: AnyItem, clear: () => void) => {
    setLoading(true); setErr(null); setMsg(null);
    try {
      const path = editingId ? `/api/admin/${kind}/${editingId}` : `/api/admin/${kind}`;
      const method = editingId ? "PUT" : "POST";
      await api(path, { method, body: JSON.stringify(form) });
      setMsg("Saved."); setEditingId(null); clear(); await load(kind);
    } catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const deleteItem = async (kind: string, id: string) => {
    if (!confirm("Delete this item?")) return;
    setLoading(true); setErr(null); setMsg(null);
    try { await api(`/api/admin/${kind}/${id}`, { method: "DELETE" }); await load(tab); setMsg("Deleted."); }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const onUpload = async (file: File, folder: string, cb: (data: any) => void) => {
    setLoading(true); setErr(null); setMsg(null);
    try { const data = await uploadFile(file, folder); cb(data); setMsg("Image uploaded."); }
    catch (e: any) { setErr(e.message); } finally { setLoading(false); }
  };

  const tabBtn = (t: Tab, label: string) => (
    <a href="#" className={tab === t ? "is-active" : ""} onClick={(e) => { e.preventDefault(); setEditingId(null); setTab(t); }}>{label}</a>
  );

  return (
    <main className="admin-shell">
      <div className="shell">
        <div className="admin-card" style={{ marginBottom: "1rem" }}>
          <div className="admin-actions" style={{ justifyContent: "space-between" }}>
            <div>
              <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />Admin</p>
              <h1 className="section-title" style={{ marginBottom: 0 }}>Niagara Dashboard</h1>
            </div>
            <div className="admin-actions">
              <a className="btn btn--ghost" href="/" target="_blank" rel="noreferrer">View site</a>
              <button className="btn btn--ghost" onClick={logout}>Logout</button>
            </div>
          </div>
          <div className="admin-nav">
            {tabBtn("settings", "Settings")}
            {tabBtn("clients", "Clients")}
            {tabBtn("services", "Services")}
            {tabBtn("products", "Products")}
            {tabBtn("posts", "Blog Posts")}
            {tabBtn("gallery", "Gallery")}
            {tabBtn("contacts", "Contacts")}
          </div>
          {loading ? <p className="admin-muted">Loading...</p> : null}
          {msg ? <p style={{ color: "#9ef0c0" }}>{msg}</p> : null}
          {err ? <p style={{ color: "#ffb3b3" }}>{err}</p> : null}
        </div>

        {tab === "settings" && (
          <div className="admin-card">
            <h2>Site Settings</h2>
            <div className="admin-form admin-grid admin-grid--2" style={{ marginTop: "1rem" }}>
              <Field label="WhatsApp number (display)"><Input value={settings.whatsappNumber || ""} onChange={e => setSettings({ ...settings, whatsappNumber: e.target.value })} /></Field>
              <Field label="WhatsApp number (international, e.g. +8801740813738)"><Input value={settings.whatsappNumberIntl || ""} onChange={e => setSettings({ ...settings, whatsappNumberIntl: e.target.value })} /></Field>
              <Field label="Phone (display)"><Input value={settings.phone || ""} onChange={e => setSettings({ ...settings, phone: e.target.value })} /></Field>
              <Field label="Phone (international)"><Input value={settings.phoneIntl || ""} onChange={e => setSettings({ ...settings, phoneIntl: e.target.value })} /></Field>
              <Field label="Contact email (receives form)"><Input value={settings.contactEmail || ""} onChange={e => setSettings({ ...settings, contactEmail: e.target.value })} /></Field>
              <Field label="Logo URL"><Input value={settings.logoUrl || ""} onChange={e => setSettings({ ...settings, logoUrl: e.target.value })} /></Field>
              <Field label="Address (English)"><TextArea value={settings.addressEn || ""} onChange={e => setSettings({ ...settings, addressEn: e.target.value })} /></Field>
              <Field label="Address (Bangla)"><TextArea value={settings.addressBn || ""} onChange={e => setSettings({ ...settings, addressBn: e.target.value })} /></Field>
              <Field label="Upload logo (Cloudinary)">
                <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/logo", (d) => setSettings({ ...settings, logoUrl: d.url, logoPublicId: d.publicId })); }} />
              </Field>
              {settings.logoUrl ? <div><p className="admin-muted">Current logo</p><img src={settings.logoUrl} alt="Logo" style={{ maxWidth: 180, borderRadius: 12, background: "#fff" }} /></div> : <div />}
            </div>
            <div className="admin-actions" style={{ marginTop: "1rem" }}>
              <button className="btn btn--primary" onClick={saveSettings} disabled={loading}>Save settings</button>
            </div>
          </div>
        )}

        {tab === "clients" && (
          <div className="admin-grid" style={{ gap: "1rem" }}>
            <div className="admin-card">
              <h2>{editingId ? "Edit client" : "Add client"}</h2>
              <div className="admin-form admin-grid admin-grid--2" style={{ marginTop: "1rem" }}>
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
                <Field label="Upload image"><input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/clients", (d) => setClientForm({ ...clientForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                <Field label="Active"><select value={clientForm.active ? "1" : "0"} onChange={e => setClientForm({ ...clientForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></select></Field>
                {clientForm.imageUrl ? <div><img src={clientForm.imageUrl} alt="Preview" style={{ maxWidth: 180, borderRadius: 12 }} /></div> : <div />}
              </div>
              <div className="admin-actions" style={{ marginTop: "1rem" }}>
                <button className="btn btn--primary" onClick={() => saveItem("clients", clientForm, () => setClientForm(emptyClient))} disabled={loading}>{editingId ? "Update" : "Add"} client</button>
                {editingId ? <button className="btn btn--ghost" onClick={() => { setEditingId(null); setClientForm(emptyClient); }}>Cancel</button> : null}
              </div>
            </div>
            <div className="admin-card">
              <h2>Existing clients</h2>
              <div className="admin-list" style={{ marginTop: "1rem" }}>
                {clients.map((item) => (
                  <div className="admin-item" key={item.id}>
                    <div className="admin-item__image">{item.imageUrl ? <img src={item.imageUrl} alt={item.nameEn} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute" }} /> : null}</div>
                    <div>
                      <strong>{item.nameEn}</strong> <span className="admin-pill">{item.sectorEn}</span>
                      <p className="admin-muted" style={{ margin: "0.4rem 0" }}>{item.feedbackEn}</p>
                      <div className="admin-actions">
                        <button className="btn btn--ghost" onClick={() => { setEditingId(item.id); setClientForm({ ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                        <button className="btn btn--ghost admin-danger" onClick={() => deleteItem("clients", item.id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
                {clients.length === 0 ? <p className="admin-muted">No clients yet. Add one above.</p> : null}
              </div>
            </div>
          </div>
        )}

        {tab === "services" && (
          <div className="admin-grid">
            <div className="admin-card">
              <h2>{editingId ? "Edit service" : "Add service"}</h2>
              <div className="admin-form admin-grid admin-grid--2" style={{ marginTop: "1rem" }}>
                <Field label="Number (e.g. 01)"><Input value={serviceForm.number} onChange={e => setServiceForm({ ...serviceForm, number: e.target.value })} /></Field>
                <Field label="Sort order"><Input type="number" value={serviceForm.sortOrder} onChange={e => setServiceForm({ ...serviceForm, sortOrder: Number(e.target.value) })} /></Field>
                <Field label="Title (EN)"><Input value={serviceForm.titleEn} onChange={e => setServiceForm({ ...serviceForm, titleEn: e.target.value })} /></Field>
                <Field label="Title (BN)"><Input value={serviceForm.titleBn} onChange={e => setServiceForm({ ...serviceForm, titleBn: e.target.value })} /></Field>
                <Field label="Description (EN)"><TextArea value={serviceForm.descriptionEn} onChange={e => setServiceForm({ ...serviceForm, descriptionEn: e.target.value })} /></Field>
                <Field label="Description (BN)"><TextArea value={serviceForm.descriptionBn} onChange={e => setServiceForm({ ...serviceForm, descriptionBn: e.target.value })} /></Field>
                <Field label="Active"><select value={serviceForm.active ? "1" : "0"} onChange={e => setServiceForm({ ...serviceForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></select></Field>
              </div>
              <div className="admin-actions" style={{ marginTop: "1rem" }}>
                <button className="btn btn--primary" onClick={() => saveItem("services", serviceForm, () => setServiceForm(emptyService))} disabled={loading}>{editingId ? "Update" : "Add"} service</button>
                {editingId ? <button className="btn btn--ghost" onClick={() => { setEditingId(null); setServiceForm(emptyService); }}>Cancel</button> : null}
              </div>
            </div>
            <div className="admin-card">
              <h2>Existing services</h2>
              <div className="admin-list" style={{ marginTop: "1rem" }}>
                {services.map((item) => (
                  <div className="admin-card" key={item.id} style={{ padding: "1rem" }}>
                    <strong>{item.number} — {item.titleEn}</strong>
                    <p className="admin-muted" style={{ margin: "0.4rem 0" }}>{item.descriptionEn}</p>
                    <div className="admin-actions">
                      <button className="btn btn--ghost" onClick={() => { setEditingId(item.id); setServiceForm({ ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                      <button className="btn btn--ghost admin-danger" onClick={() => deleteItem("services", item.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "products" && (
          <div className="admin-grid">
            <div className="admin-card">
              <h2>{editingId ? "Edit product" : "Add product"}</h2>
              <div className="admin-form admin-grid admin-grid--2" style={{ marginTop: "1rem" }}>
                <Field label="Title (EN)"><Input value={productForm.titleEn} onChange={e => setProductForm({ ...productForm, titleEn: e.target.value })} /></Field>
                <Field label="Title (BN)"><Input value={productForm.titleBn} onChange={e => setProductForm({ ...productForm, titleBn: e.target.value })} /></Field>
                <Field label="Note (EN)"><TextArea value={productForm.noteEn} onChange={e => setProductForm({ ...productForm, noteEn: e.target.value })} /></Field>
                <Field label="Note (BN)"><TextArea value={productForm.noteBn} onChange={e => setProductForm({ ...productForm, noteBn: e.target.value })} /></Field>
                <Field label="Accent"><select value={productForm.accent} onChange={e => setProductForm({ ...productForm, accent: e.target.value })}><option value="blue">blue</option><option value="gold">gold</option><option value="mint">mint</option></select></Field>
                <Field label="Sort order"><Input type="number" value={productForm.sortOrder} onChange={e => setProductForm({ ...productForm, sortOrder: Number(e.target.value) })} /></Field>
                <Field label="Image URL"><Input value={productForm.imageUrl} onChange={e => setProductForm({ ...productForm, imageUrl: e.target.value })} /></Field>
                <Field label="Upload image"><input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/products", (d) => setProductForm({ ...productForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                <Field label="Active"><select value={productForm.active ? "1" : "0"} onChange={e => setProductForm({ ...productForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></select></Field>
                {productForm.imageUrl ? <div><img src={productForm.imageUrl} alt="Preview" style={{ maxWidth: 180, borderRadius: 12 }} /></div> : <div />}
              </div>
              <div className="admin-actions" style={{ marginTop: "1rem" }}>
                <button className="btn btn--primary" onClick={() => saveItem("products", productForm, () => setProductForm(emptyProduct))} disabled={loading}>{editingId ? "Update" : "Add"} product</button>
                {editingId ? <button className="btn btn--ghost" onClick={() => { setEditingId(null); setProductForm(emptyProduct); }}>Cancel</button> : null}
              </div>
            </div>
            <div className="admin-card">
              <h2>Existing products</h2>
              <div className="admin-list" style={{ marginTop: "1rem" }}>
                {products.map((item) => (
                  <div className="admin-item" key={item.id}>
                    <div className="admin-item__image">{item.imageUrl ? <img src={item.imageUrl} alt={item.titleEn} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute" }} /> : null}</div>
                    <div>
                      <strong>{item.titleEn}</strong> <span className="admin-pill">{item.accent}</span>
                      <p className="admin-muted" style={{ margin: "0.4rem 0" }}>{item.noteEn}</p>
                      <div className="admin-actions">
                        <button className="btn btn--ghost" onClick={() => { setEditingId(item.id); setProductForm({ ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                        <button className="btn btn--ghost admin-danger" onClick={() => deleteItem("products", item.id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "posts" && (
          <div className="admin-grid">
            <div className="admin-card">
              <h2>{editingId ? "Edit blog post" : "Add blog post"}</h2>
              <p className="admin-muted">These appear as the "Built for businesses..." cards and open as /blog/[slug].</p>
              <div className="admin-form admin-grid admin-grid--2" style={{ marginTop: "1rem" }}>
                <Field label="Slug (e.g. restaurants)"><Input value={postForm.slug} onChange={e => setPostForm({ ...postForm, slug: e.target.value })} /></Field>
                <Field label="Sort order"><Input type="number" value={postForm.sortOrder} onChange={e => setPostForm({ ...postForm, sortOrder: Number(e.target.value) })} /></Field>
                <Field label="Title (EN)"><Input value={postForm.titleEn} onChange={e => setPostForm({ ...postForm, titleEn: e.target.value })} /></Field>
                <Field label="Title (BN)"><Input value={postForm.titleBn} onChange={e => setPostForm({ ...postForm, titleBn: e.target.value })} /></Field>
                <Field label="Excerpt (EN)"><TextArea value={postForm.excerptEn} onChange={e => setPostForm({ ...postForm, excerptEn: e.target.value })} /></Field>
                <Field label="Excerpt (BN)"><TextArea value={postForm.excerptBn} onChange={e => setPostForm({ ...postForm, excerptBn: e.target.value })} /></Field>
                <Field label="Body (EN)"><TextArea style={{ minHeight: 180 }} value={postForm.bodyEn} onChange={e => setPostForm({ ...postForm, bodyEn: e.target.value })} /></Field>
                <Field label="Body (BN)"><TextArea style={{ minHeight: 180 }} value={postForm.bodyBn} onChange={e => setPostForm({ ...postForm, bodyBn: e.target.value })} /></Field>
                <Field label="Image URL"><Input value={postForm.imageUrl} onChange={e => setPostForm({ ...postForm, imageUrl: e.target.value })} /></Field>
                <Field label="Upload image"><input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/posts", (d) => setPostForm({ ...postForm, imageUrl: d.url, publicId: d.publicId })); }} /></Field>
                <Field label="Active"><select value={postForm.active ? "1" : "0"} onChange={e => setPostForm({ ...postForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></select></Field>
                {postForm.imageUrl ? <div><img src={postForm.imageUrl} alt="Preview" style={{ maxWidth: 220, borderRadius: 12 }} /></div> : <div />}
              </div>
              <div className="admin-actions" style={{ marginTop: "1rem" }}>
                <button className="btn btn--primary" onClick={() => saveItem("posts", postForm, () => setPostForm(emptyPost))} disabled={loading}>{editingId ? "Update" : "Add"} post</button>
                {editingId ? <button className="btn btn--ghost" onClick={() => { setEditingId(null); setPostForm(emptyPost); }}>Cancel</button> : null}
              </div>
            </div>
            <div className="admin-card">
              <h2>Existing posts</h2>
              <div className="admin-list" style={{ marginTop: "1rem" }}>
                {posts.map((item) => (
                  <div className="admin-item" key={item.id}>
                    <div className="admin-item__image">{item.imageUrl ? <img src={item.imageUrl} alt={item.titleEn} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute" }} /> : null}</div>
                    <div>
                      <strong>{item.titleEn}</strong> <span className="admin-pill">/blog/{item.slug}</span>
                      <p className="admin-muted" style={{ margin: "0.4rem 0" }}>{item.excerptEn}</p>
                      <div className="admin-actions">
                        <button className="btn btn--ghost" onClick={() => { setEditingId(item.id); setPostForm({ ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                        <button className="btn btn--ghost admin-danger" onClick={() => deleteItem("posts", item.id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "gallery" && (
          <div className="admin-grid">
            <div className="admin-card">
              <h2>{editingId ? "Edit gallery image" : "Add gallery image"}</h2>
              <div className="admin-form admin-grid admin-grid--2" style={{ marginTop: "1rem" }}>
                <Field label="Title (EN)"><Input value={galleryForm.titleEn} onChange={e => setGalleryForm({ ...galleryForm, titleEn: e.target.value })} /></Field>
                <Field label="Title (BN)"><Input value={galleryForm.titleBn} onChange={e => setGalleryForm({ ...galleryForm, titleBn: e.target.value })} /></Field>
                <Field label="Alt (EN)"><Input value={galleryForm.altEn} onChange={e => setGalleryForm({ ...galleryForm, altEn: e.target.value })} /></Field>
                <Field label="Alt (BN)"><Input value={galleryForm.altBn} onChange={e => setGalleryForm({ ...galleryForm, altBn: e.target.value })} /></Field>
                <Field label="Caption (EN)"><TextArea value={galleryForm.captionEn} onChange={e => setGalleryForm({ ...galleryForm, captionEn: e.target.value })} /></Field>
                <Field label="Caption (BN)"><TextArea value={galleryForm.captionBn} onChange={e => setGalleryForm({ ...galleryForm, captionBn: e.target.value })} /></Field>
                <Field label="Sort order"><Input type="number" value={galleryForm.sortOrder} onChange={e => setGalleryForm({ ...galleryForm, sortOrder: Number(e.target.value) })} /></Field>
                <Field label="Active"><select value={galleryForm.active ? "1" : "0"} onChange={e => setGalleryForm({ ...galleryForm, active: e.target.value === "1" })}><option value="1">Yes</option><option value="0">No</option></select></Field>
                <Field label="Image URL"><Input value={galleryForm.src} onChange={e => setGalleryForm({ ...galleryForm, src: e.target.value })} /></Field>
                <Field label="Upload image"><input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) onUpload(f, "niagara-custom/gallery", (d) => setGalleryForm({ ...galleryForm, src: d.url, publicId: d.publicId, width: d.width || 1200, height: d.height || 1600 })); }} /></Field>
                {galleryForm.src ? <div><img src={galleryForm.src} alt="Preview" style={{ maxWidth: 220, borderRadius: 12 }} /></div> : <div />}
              </div>
              <div className="admin-actions" style={{ marginTop: "1rem" }}>
                <button className="btn btn--primary" onClick={() => saveItem("gallery", galleryForm, () => setGalleryForm(emptyGallery))} disabled={loading}>{editingId ? "Update" : "Add"} image</button>
                {editingId ? <button className="btn btn--ghost" onClick={() => { setEditingId(null); setGalleryForm(emptyGallery); }}>Cancel</button> : null}
              </div>
            </div>
            <div className="admin-card">
              <h2>Existing gallery images</h2>
              <div className="admin-list" style={{ marginTop: "1rem" }}>
                {gallery.map((item) => (
                  <div className="admin-item" key={item.id}>
                    <div className="admin-item__image">{item.src ? <img src={item.src} alt={item.altEn} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute" }} /> : null}</div>
                    <div>
                      <strong>{item.titleEn}</strong>
                      <p className="admin-muted" style={{ margin: "0.4rem 0" }}>{item.captionEn}</p>
                      <div className="admin-actions">
                        <button className="btn btn--ghost" onClick={() => { setEditingId(item.id); setGalleryForm({ ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                        <button className="btn btn--ghost admin-danger" onClick={() => deleteItem("gallery", item.id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "contacts" && (
          <div className="admin-card">
            <h2>Contact submissions</h2>
            <p className="admin-muted">Saved when someone submits the contact form. Email is also sent via configured Mailtrap/SMTP.</p>
            <div style={{ overflowX: "auto", marginTop: "1rem" }}>
              <table className="admin-table">
                <thead><tr><th>Date</th><th>Name</th><th>Business</th><th>Email</th><th>Phone</th><th>Message</th></tr></thead>
                <tbody>
                  {contacts.map((item) => (
                    <tr key={item.id}>
                      <td>{new Date(item.createdAt).toLocaleString()}</td>
                      <td>{item.name}</td>
                      <td>{item.business}</td>
                      <td>{item.email}</td>
                      <td>{item.phone || "-"}</td>
                      <td style={{ minWidth: 260, whiteSpace: "pre-wrap" }}>{item.message || "-"}</td>
                    </tr>
                  ))}
                  {contacts.length === 0 ? <tr><td colSpan={6} className="admin-muted">No submissions yet.</td></tr> : null}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
