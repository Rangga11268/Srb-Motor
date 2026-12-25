import { ShieldCheck, Clock, Truck } from "lucide-react";

const items = [
  {
    icon: <ShieldCheck className="w-10 h-10 mb-6 text-[#1c69d4]" />,
    title: "GARANSI RESMI",
    desc: "Komitmen kami pada kualitas. Garansi penuh sesuai ketentuan pabrikan untuk setiap unit.",
  },
  {
    icon: <Clock className="w-10 h-10 mb-6 text-[#1c69d4]" />,
    title: "PROSES EFISIEN",
    desc: "Persetujuan pembiayaan yang instan. Bekerja sama dengan sistem terpadu.",
  },
  {
    icon: <Truck className="w-10 h-10 mb-6 text-[#1c69d4]" />,
    title: "PENGIRIMAN UNIT",
    desc: "Distribusi kendaraan diantarkan langsung ke kediaman Anda di seluruh cover area.",
  },
];

export function TrustIndicators() {
  return (
    <section className="py-24 bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-16 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-800">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center px-4 pt-10 md:pt-0"
            >
              {item.icon}
              <h4 className="text-lg font-light uppercase tracking-[0.2em] mb-4">
                {item.title}
              </h4>
              <p className="text-[#bbbbbb] font-sans text-sm leading-relaxed max-w-xs">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
