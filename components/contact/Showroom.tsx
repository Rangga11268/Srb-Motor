import { MapPin } from "lucide-react";

export function Showroom() {
  return (
    <section className="bg-black text-white py-24 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 text-white animate-pulse">
              KUNJUNGI FASILITAS KAMI
            </h2>
            <p className="text-gray-400 font-light text-lg mb-10 max-w-sm leading-relaxed uppercase tracking-wide">
              Temui tim ahli kami dan lihat inventaris kendaraan dalam kondisi aslinya.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-[#1c69d4] shrink-0" />
                <div>
                  <p className="font-bold text-[11px] uppercase tracking-widest text-[#1c69d4] mb-1">
                    ALAMAT SHOWROOM
                  </p>
                  <p className="font-light text-gray-300 uppercase break-words">
                    Jl. Lori Sakti No.22, RT.001/RW.001, Kaliabang Tengah, Kec. Bekasi Utara, Kota Bks, Jawa Barat 17125
                  </p>
                </div>
              </div>
              <div className="flex gap-4 pt-4 border-t border-gray-800">
                <div className="w-6 shrink-0"></div>
                <div>
                  <p className="font-bold text-[11px] uppercase tracking-widest text-[#1c69d4] mb-1">
                    JAM OPERASIONAL
                  </p>
                  <p className="font-light text-gray-300 uppercase leading-relaxed">
                    SENIN - SABTU : 08:00 - 17:00 WIB <br />
                    MINGGU : TUTUP
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] border border-gray-800 bg-zinc-950 overflow-hidden group">
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#1c69d4] z-20 pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#1c69d4] z-20 pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#1c69d4] z-20 pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#1c69d4] z-20 pointer-events-none group-hover:scale-110 transition-transform" />
            <div className="w-full h-full relative overflow-hidden grayscale contrast-[1.15] invert opacity-75 group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0 transition-all duration-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4623780824445!2d107.0002294108153!3d-6.202572560735418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6989612b68d3c1%3A0xa345594d8a856780!2sSRB%20Motor%20Bekasi!5e0!3m2!1sid!2sid!4v1781607811201!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
