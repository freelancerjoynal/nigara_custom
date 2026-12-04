import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.blogPost.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const item = await prisma.blogPost.create({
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
