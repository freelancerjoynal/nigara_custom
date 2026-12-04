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
  const item = await prisma.product.update({
    where: { id },
    data: {
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
      titleEn: String(body.titleEn || "").trim(),
      titleBn: String(body.titleBn || "").trim(),
      noteEn: String(body.noteEn || "").trim(),
      noteBn: String(body.noteBn || "").trim(),
      imageUrl: String(body.imageUrl || "").trim(),
      publicId: body.publicId || null,
      accent: String(body.accent || "blue").trim(),
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const existing = await prisma.product.findUnique({ where: { id } });
  if (existing?.publicId) await destroyImage(existing.publicId);
  await prisma.product.delete({ where: { id } });
  revalidateSiteData();
  return NextResponse.json({ ok: true });
}
