import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Kontak, FAQ & Panduan Pengajuan | SRB Motors Bekasi",
  description:
    "Hubungi SRB Motors Bekasi, pelajari syarat pengajuan kredit atau pembelian tunai, serta temukan jawaban atas pertanyaan umum seputar pembelian motor baru.",
};

export default function ContactPage() {
  return <ContactClient />;
}
