import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.heroSlide.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const item = await prisma.heroSlide.create({
    data: {
      sortOrder: Number(body.sortOrder || 0),
      active: body.active !== false,
      imageUrl: String(body.imageUrl || body.src || "").trim(),
      publicId: body.publicId || null,
      altEn: String(body.altEn || "").trim(),
      altBn: String(body.altBn || "").trim(),
    },
  });
  revalidateSiteData();
  return NextResponse.json({ item });
}
