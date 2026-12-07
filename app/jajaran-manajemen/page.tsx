import type { Metadata } from "next";
import Team from "@/components/Team";
import { OG_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jajaran Manajemen",
  description: "Kenali jajaran manajemen Intramedika yang memimpin transformasi digital kesehatan Indonesia.",
  alternates: { canonical: "/jajaran-manajemen/" },
  openGraph: {
    ...OG_BASE,
    url: "/jajaran-manajemen/",
    title: "Jajaran Manajemen | Intramedika",
    description: "Kenali jajaran manajemen Intramedika yang memimpin transformasi digital kesehatan Indonesia.",
  },
};

export default function JajaranManajemenPage() {
  return <Team team="manajemen" />;
}
