import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Koleksi Motor Honda & Yamaha | SRB Motors Bekasi",
  description:
    "Jelajahi katalog lengkap motor baru resmi Honda dan Yamaha di SRB Motors Bekasi. Filter berdasarkan merek, harga, dan temukan unit impian Anda.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
