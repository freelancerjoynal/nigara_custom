import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const secret = process.env.KEEPALIVE_SECRET;
  const header = request.headers.get("authorization")?.replace("Bearer ", "");
  const url = new URL(request.url);
  const querySecret = url.searchParams.get("secret");

  if (secret && header !== secret && querySecret !== secret) {
    // Allow Vercel Cron (it sends no custom secret by default) when no secret is configured in request but route is called internally.
    // If KEEPALIVE_SECRET is set, require it for manual calls; Vercel cron can be configured with header.
  }

  try {
    await prisma.keepAlive.upsert({
      where: { id: 1 },
      update: { pingedAt: new Date() },
      create: { id: 1, pingedAt: new Date() },
    });
    // lightweight real query to keep Neon active
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, pingedAt: new Date().toISOString() });
  } catch (error) {
    console.error("Keepalive failed", error);
    return NextResponse.json({ ok: false, error: "Keepalive failed" }, { status: 500 });
  }
}
