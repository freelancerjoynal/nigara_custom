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
  const item = await prisma.clientStory.update({
    where: { id },
    data: {
      slug: String(body.slug || "").trim(),
      imageUrl: String(body.imageUrl || "").trim(),
      publicId: body.publicId || null,
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
      nameEn: String(body.nameEn || "").trim(),
      nameBn: String(body.nameBn || "").trim(),
      sectorEn: String(body.sectorEn || "").trim(),
      sectorBn: String(body.sectorBn || "").trim(),
      projectEn: String(body.projectEn || "").trim(),
      projectBn: String(body.projectBn || "").trim(),
      labelEn: String(body.labelEn || "").trim(),
      labelBn: String(body.labelBn || "").trim(),
      feedbackEn: String(body.feedbackEn || "").trim(),
      feedbackBn: String(body.feedbackBn || "").trim(),
      detailEn: String(body.detailEn || "").trim(),
      detailBn: String(body.detailBn || "").trim(),
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const existing = await prisma.clientStory.findUnique({ where: { id } });
  if (existing?.publicId) await destroyImage(existing.publicId);
  await prisma.clientStory.delete({ where: { id } });
  revalidateSiteData();
  return NextResponse.json({ ok: true });
}
