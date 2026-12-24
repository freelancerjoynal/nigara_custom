import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  revalidateSiteData();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const data = {
    logoUrl: body.logoUrl || null,
    logoPublicId: body.logoPublicId || null,
    whatsappNumber: String(body.whatsappNumber || "").trim(),
    whatsappNumberIntl: String(body.whatsappNumberIntl || "").trim(),
    phone: String(body.phone || "").trim(),
    phoneIntl: String(body.phoneIntl || "").trim(),
    addressEn: String(body.addressEn || "").trim(),
    addressBn: String(body.addressBn || "").trim(),
    contactEmail: String(body.contactEmail || "").trim(),
    heroMode: body.heroMode === "images" ? "images" : "video",
    heroVideoUrl: body.heroVideoUrl ? String(body.heroVideoUrl).trim() : null,
    heroVideoPublicId: body.heroVideoPublicId ? String(body.heroVideoPublicId).trim() : null,
  };
  const settings = await prisma.siteSettings.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  revalidateSiteData();
  return NextResponse.json({ settings });
}
