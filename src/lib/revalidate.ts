import { revalidatePath, revalidateTag } from "next/cache";

export function revalidateSiteData() {
  try {
    // Next 16 expects (tag, profile)
    (revalidateTag as unknown as (tag: string, profile: string) => void)("site-data", "max");
  } catch {
    try {
      // fallback for older signature
      (revalidateTag as unknown as (tag: string) => void)("site-data");
    } catch {
      // ignore
    }
  }
  try { revalidatePath("/"); } catch {}
}
