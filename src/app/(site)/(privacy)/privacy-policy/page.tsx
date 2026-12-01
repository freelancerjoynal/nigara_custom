import type { Metadata } from "next";
import { en } from "@/content";
import { PolicyContent, PolicyHero } from "@/components/privacy";

export const metadata: Metadata = {
  title: en.pages.privacy.title,
  description: en.pages.privacy.description,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PolicyHero />
      <PolicyContent />
    </>
  );
}
