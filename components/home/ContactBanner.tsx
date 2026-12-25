import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ContactBanner() {
  return (
    <section className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 bg-[#262626] p-12 lg:p-20 relative overflow-hidden rounded-none">
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
            <span className="text-[200px] leading-none absolute -right-10 -top-10 font-bold text-white">
              SRB
            </span>
          </div>
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h2 className="text-3xl md:text-4xl text-white font-light uppercase tracking-wide leading-tight mb-6">
              Hubungi <span className="font-bold">Konsultan Kami</span>
            </h2>
            <p className="text-[#bbbbbb] font-sans">
              Hubungi SRB Motors untuk konsultasi pemesanan, simulasi kredit,
              maupun layanan purna jual kendaraan Anda.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              href="https://wa.me/628978638849"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#25D366] border border-[#25D366] text-white hover:bg-transparent hover:text-[#25D366] transition-all uppercase text-xs tracking-widest font-bold flex items-center justify-center gap-3 shadow-[0_4px_14px_0_rgba(37,211,102,0.3)]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Hubungi WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
