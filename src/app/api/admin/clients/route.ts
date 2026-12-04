import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.clientStory.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const item = await prisma.clientStory.create({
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
