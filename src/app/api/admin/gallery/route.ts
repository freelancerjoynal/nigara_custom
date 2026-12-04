import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const item = await prisma.galleryImage.create({
    data: {
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
      src: String(body.src || "").trim(),
      publicId: body.publicId || null,
      altEn: String(body.altEn || "").trim(),
      altBn: String(body.altBn || "").trim(),
      titleEn: String(body.titleEn || "").trim(),
      titleBn: String(body.titleBn || "").trim(),
      captionEn: String(body.captionEn || "").trim(),
      captionBn: String(body.captionBn || "").trim(),
      width: Number(body.width || 1200),
      height: Number(body.height || 1600),
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}
