import { Search, MessageCircle, ShieldCheck, Truck } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Pilih Unit",
    desc: "Eksplorasi katalog motor Honda & Yamaha terbaru sesuai kebutuhan Anda.",
    icon: <Search className="w-6 h-6" />,
  },
  {
    step: "02",
    title: "Konsultasi",
    desc: "Hubungi konsultan kami untuk simulasi kredit atau negosiasi harga cash.",
    icon: <MessageCircle className="w-6 h-6" />,
  },
  {
    step: "03",
    title: "Verifikasi",
    desc: "Lengkapi dokumen pendukung untuk proses administrasi yang cepat.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    step: "04",
    title: "Unit Dikirim",
    desc: "Motor Anda diantarkan langsung ke depan pintu rumah oleh tim kami.",
    icon: <Truck className="w-6 h-6" />,
  },
];

export function PurchaseGuide() {
  return (
    <section className="py-24 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center lg:text-left">
        <div className="mb-16 space-y-4">
          <span className="text-[#1c69d4] font-black text-[10px] tracking-[0.4em] uppercase block">
            PROSES PEMESANAN
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#262626] uppercase tracking-tighter leading-none">
            LANGKAH <span className="text-gray-400">MUDAH.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 p-10 hover:border-[#1c69d4] transition-colors relative group"
            >
              <div className="absolute top-10 right-10 text-4xl font-black text-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {item.step}
              </div>
              <div className="w-12 h-12 bg-[#1c69d4] flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h4 className="text-lg font-black text-[#262626] uppercase tracking-widest mb-4">
                {item.title}
              </h4>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
