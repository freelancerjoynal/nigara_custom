import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";
import { destroyImage } from "@/lib/cloudinary";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const body = await request.json();
  const item = await prisma.galleryImage.update({
    where: { id },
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

export async function DELETE(_request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const existing = await prisma.galleryImage.findUnique({ where: { id } });
  if (existing?.publicId) await destroyImage(existing.publicId);
  await prisma.galleryImage.delete({ where: { id } });
  revalidateSiteData();
  return NextResponse.json({ ok: true });
}
