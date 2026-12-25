import { MapPin, Clock, Navigation } from "lucide-react";
import { ShowroomMap } from "@/components/home/ShowroomMap";

export function ShowroomLocation() {
  return (
    <section className="py-24 bg-black text-white border-t border-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(28,105,212,0.05)_0%,_transparent_60%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Address Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[#1c69d4] uppercase tracking-[0.2em] text-xs font-bold font-sans block mb-3">
                {"// Lokasi Showroom Kami"}
              </span>
              <h2 className="text-4xl md:text-5xl font-light uppercase tracking-tight text-white leading-tight">
                KUNJUNGI <span className="font-bold">SRB MOTOR</span>
              </h2>
            </div>
            <p className="text-zinc-400 font-light leading-relaxed">
              Silakan datang langsung ke showroom utama kami untuk melihat
              berbagai unit Honda & Yamaha secara langsung, berkonsultasi
              mengenai promo kredit, atau melakukan transaksi pembelian secara
              langsung.
            </p>

            <div className="space-y-6 pt-4 border-t border-zinc-900">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-[#1c69d4] shrink-0 mt-1" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1c69d4] mb-1">
                    Alamat Lengkap
                  </h4>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed uppercase">
                    Jl. Lori Sakti No.22, RT.001/RW.001, Kaliabang Tengah,
                    Kec. Bekasi Utara, Kota Bks, Jawa Barat 17125
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-zinc-850">
                <Clock className="w-6 h-6 text-[#1c69d4] shrink-0 mt-1" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1c69d4] mb-1">
                    Jam Kerja Showroom
                  </h4>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    SENIN - SABTU : 08:00 - 17:00 WIB <br />
                    MINGGU : TUTUP (Pemesanan online tetap dilayani via WA)
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-zinc-850">
                <Navigation className="w-6 h-6 text-[#1c69d4] shrink-0 mt-1" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1c69d4] mb-1">
                    Koordinat GPS
                  </h4>
                  <p className="text-sm text-zinc-300 font-mono">
                    -6.202450, 107.002853
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://maps.app.goo.gl/XY85E7th3cARM2719"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1c69d4] hover:bg-[#0653b6] text-white font-bold uppercase text-[10px] tracking-widest transition-colors rounded-none cursor-pointer"
              >
                <Navigation size={14} />
                Petunjuk Arah (Google Maps)
              </a>
            </div>
          </div>

          {/* Custom Styled Map Frame */}
          <div className="lg:col-span-7">
            <ShowroomMap />
          </div>
        </div>
      </div>
    </section>
  );
}
