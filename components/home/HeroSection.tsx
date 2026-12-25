import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function HeroSection() {
  return (
    <section className="relative w-full pt-20 min-h-[90vh] bg-[#111111] overflow-hidden flex flex-col justify-center">
      {/* Full Bleed Image (Cinematic lighting) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <Image
          src="/assets/img/banner.webp"
          alt="SRB Motor Showcase"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-[#111111]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-12">
        <div className="max-w-3xl space-y-8">
          <div className="space-y-4">
            <span className="text-[#1c69d4] uppercase tracking-[0.2em] text-xs font-bold font-sans block">
              Dealer Resmi & Terpercaya
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] text-white font-light uppercase leading-[1.1] tracking-tight">
              Tentukan
              <br />
              KENDARAAN
              <br />
              <span className="text-white font-bold">ANDA.</span>
            </h1>
            <p className="text-[#bbbbbb] text-lg font-sans leading-relaxed max-w-xl">
              Rasakan sensasi berkendara dengan unit terbaik dari SRB Motor.
              Performa maksimal untuk perjalanan tak terbatas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <Link href="/gallery">
              <button className="w-full sm:w-auto relative px-10 py-4 bg-[#ffffff] text-[#262626] font-bold uppercase text-xs tracking-widest transition-colors hover:bg-[#1c69d4] hover:text-white rounded-none border border-transparent shadow-none flex items-center justify-center gap-3 cursor-pointer">
                Lihat Koleksi
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <a
              href="https://wa.me/628978638849"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-transparent text-white border border-white font-bold uppercase text-xs tracking-widest transition-all hover:bg-[#25D366] hover:border-[#25D366] hover:text-white rounded-none shadow-none flex items-center justify-center gap-3 group"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:text-white transition-colors" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
