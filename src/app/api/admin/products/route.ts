import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.product.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const item = await prisma.product.create({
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
