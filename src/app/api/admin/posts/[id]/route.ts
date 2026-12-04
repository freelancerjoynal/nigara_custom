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
  const item = await prisma.blogPost.update({
    where: { id },
    data: {
      slug: String(body.slug || "").trim(),
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
      imageUrl: String(body.imageUrl || "").trim(),
      publicId: body.publicId || null,
      titleEn: String(body.titleEn || "").trim(),
      titleBn: String(body.titleBn || "").trim(),
      excerptEn: String(body.excerptEn || "").trim(),
      excerptBn: String(body.excerptBn || "").trim(),
      bodyEn: String(body.bodyEn || "").trim(),
      bodyBn: String(body.bodyBn || "").trim(),
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (existing?.publicId) await destroyImage(existing.publicId);
  await prisma.blogPost.delete({ where: { id } });
  revalidateSiteData();
  return NextResponse.json({ ok: true });
}
