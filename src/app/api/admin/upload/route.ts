import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { uploadImage } from "@/lib/cloudinary";

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  try {
    const form = await request.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "niagara-custom");
    if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
    const result = await uploadImage(file, folder);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Upload failed", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
