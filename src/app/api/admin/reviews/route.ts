import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidateSiteData } from "@/lib/revalidate";

export async function GET() {
  const auth = await requireAdmin();
  if (auth) return auth;
  const items = await prisma.clientReview.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth) return auth;
  const body = await request.json();
  const imageUrl = String(body.imageUrl || "").trim();
  if (!imageUrl) {
    return NextResponse.json({ error: "Please upload a review screenshot first." }, { status: 400 });
  }
  const item = await prisma.clientReview.create({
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
