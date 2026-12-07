import type { Metadata } from "next";
import Team from "@/components/Team";
import { OG_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jajaran Healthcare Specialists",
  description: "Kenali tim healthcare specialists Intramedika yang mendampingi implementasi solusi kesehatan digital.",
  alternates: { canonical: "/healthcare-specialists/" },
  openGraph: {
    ...OG_BASE,
    url: "/healthcare-specialists/",
    title: "Jajaran Healthcare Specialists | Intramedika",
    description: "Kenali tim healthcare specialists Intramedika yang mendampingi implementasi solusi kesehatan digital.",
  },
};

export default function HealthcareSpecialistsPage() {
  return <Team team="healthcare" />;
}
