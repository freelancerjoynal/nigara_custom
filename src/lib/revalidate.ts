import { revalidatePath, revalidateTag } from "next/cache";

const PUBLIC_PATHS = ["/", "/gallery", "/clients", "/contact", "/blog"];

export function revalidateSiteData() {
  // Invalidate cached data (used by public pages via "use cache" + cacheTag("site-data")).
  try {
    (revalidateTag as unknown as (tag: string, profile: string) => void)("site-data", "max");
  } catch {
    try {
      (revalidateTag as unknown as (tag: string) => void)("site-data");
    } catch {
      // ignore
    }
  }

  // Revalidate public routes so the next visit gets the fresh static/prerendered page.
  for (const path of PUBLIC_PATHS) {
    try { revalidatePath(path); } catch {}
  }
  // Also revalidate blog post pages (dynamic segment) and the whole site layout as a safety net.
  try { revalidatePath("/blog/[slug]", "page"); } catch {}
  try { revalidatePath("/", "layout"); } catch {}
}
