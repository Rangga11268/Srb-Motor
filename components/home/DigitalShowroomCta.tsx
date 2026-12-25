import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/ui/Logo";
import { ArrowRight } from "lucide-react";

export function DigitalShowroomCta() {
  return (
    <section className="relative py-40 bg-black overflow-hidden group">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1c69d422_0%,_transparent_70%)] opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <Logo
            className="w-[800px] h-auto grayscale brightness-200 contrast-200"
            dark={true}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col items-center text-center space-y-12">
          <div className="space-y-4">
            <span className="text-[#1c69d4] font-black text-[10px] tracking-[0.5em] uppercase block">
              SRB MOTOR - SINAR SURYA MATAHARI DIGITAL
            </span>
            <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-4">
              SHOWROOM <br />
              <span
                className="text-outline text-transparent"
                style={{
                  WebkitTextStroke: "1px rgba(255,255,255,0.3)",
                }}
              >
                DIGITAL
              </span>
            </h2>
            <p className="text-gray-400 font-medium text-sm md:text-lg max-w-2xl mx-auto uppercase tracking-widest leading-relaxed opacity-80">
              Temukan unit impian Anda dari katalog lengkap Yamaha & Honda.{" "}
              <br className="hidden md:block" />
              Transaksi aman, proses cepat, dan unit siap diantarkan.
            </p>
          </div>

          {/* Mockup Poster Showcase */}
          <div className="relative w-full max-w-5xl aspect-[16/10] overflow-hidden border border-zinc-800 bg-zinc-950/50 p-2 md:p-4 shadow-[0_0_80px_rgba(28,105,212,0.15)] group/poster">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/assets/promotion/promotionPoster.webp"
                alt="SRB Motor Digital Showroom Mockup"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover opacity-85 group-hover/poster:opacity-100 group-hover/poster:scale-[1.02] transition-all duration-700 ease-out"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-6 px-16 py-6 bg-white text-black hover:bg-[#1c69d4] hover:text-white transition-all duration-500 font-black text-[12px] tracking-[0.3em] uppercase group/btn relative overflow-hidden shadow-[0_0_50px_rgba(28,105,212,0.3)] hover:shadow-[0_0_80px_rgba(28,105,212,0.6)]"
            >
              <span className="relative z-10">EKSPLORASI SELURUH MODEL</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-3 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            </Link>
          </div>

          {/* Fine Industrial Detail */}
          <div className="flex items-center gap-4 pt-12 opacity-30">
            <div className="w-12 h-px bg-white/30 text-xs"></div>
            <span className="text-[9px] font-black tracking-widest uppercase">
              SRB MOTOR - EST. 2012
            </span>
            <div className="w-12 h-px bg-white/30"></div>
          </div>
        </div>
      </div>

      {/* Visual Accent */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
}
