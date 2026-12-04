import type { Metadata } from "next";
import { en } from "@/content";
import { ClientsSection } from "@/components/home";

export const metadata: Metadata = {
  title: "Our Clients",
  description: en.home.clients.description,
  alternates: { canonical: "/clients" },
};

export default function ClientsPage() {
  return (
    <div style={{ paddingTop: "5rem" }}>
      <ClientsSection showAllLink={false} />
    </div>
  );
}
