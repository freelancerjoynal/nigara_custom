import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.service.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const item = await prisma.service.create({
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
