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
  const item = await prisma.service.update({
    where: { id },
    data: {
      number: String(body.number || "").trim(),
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
      titleEn: String(body.titleEn || "").trim(),
      titleBn: String(body.titleBn || "").trim(),
      descriptionEn: String(body.descriptionEn || "").trim(),
      descriptionBn: String(body.descriptionBn || "").trim(),
      imageUrl: body.imageUrl || null,
      publicId: body.publicId || null,
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const existing = await prisma.service.findUnique({ where: { id } });
  if (existing?.publicId) await destroyImage(existing.publicId);
  await prisma.service.delete({ where: { id } });
  revalidateSiteData();
  return NextResponse.json({ ok: true });
}
