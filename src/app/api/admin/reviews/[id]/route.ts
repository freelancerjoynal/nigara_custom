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
  const imageUrl = String(body.imageUrl || "").trim();
  if (!imageUrl) {
    return NextResponse.json({ error: "Please upload a review screenshot first." }, { status: 400 });
  }
  const item = await prisma.clientReview.update({
    where: { id },
    data: {
      imageUrl,
      publicId: body.publicId || null,
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const { id } = await params;
  const existing = await prisma.clientReview.findUnique({ where: { id } });
  if (existing?.publicId) await destroyImage(existing.publicId);
  await prisma.clientReview.delete({ where: { id } });
  revalidateSiteData();
  return NextResponse.json({ ok: true });
}
