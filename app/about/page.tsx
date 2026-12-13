import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "Tentang Kami & Lokasi Cabang | SRB Motors Bekasi",
  description:
    "Mengenal SRB Motors Bekasi, dealer resmi motor baru Honda & Yamaha terpercaya dengan layanan transparan, unit 100% resmi, dan jaringan cabang di Bekasi.",
};

export default function AboutPage() {
  return <AboutClient />;
}
