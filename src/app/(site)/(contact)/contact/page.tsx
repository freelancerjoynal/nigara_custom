import type { Metadata } from "next";
import { en } from "@/content";
import { ContactDetails, ContactHero, InquiryForm } from "@/components/contact";

export const metadata: Metadata = {
  title: en.pages.contact.title,
  description: en.pages.contact.description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactDetails />
      <InquiryForm />
    </>
  );
}
