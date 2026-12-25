import Image from "next/image";

const partners = [
  { name: "ADIRA", src: "/assets/img/adira.webp" },
  { name: "FIF", src: "/assets/img/fif.webp" },
  { name: "OTO", src: "/assets/img/oto.webp" },
  { name: "MUF", src: "/assets/img/muf.webp" },
  { name: "BAF", src: "/assets/img/baf.webp" },
];

export function FinancingPartners() {
  return (
    <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-6 md:gap-12">
        <div className="flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-12 text-center md:text-left">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] leading-relaxed">
            MITRA
            <br className="hidden md:block" />
            PEMBIAYAAN
          </p>
        </div>
        <div className="flex-grow w-full">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 items-center justify-items-center">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="w-full h-12 md:h-16 flex items-center justify-center p-2 rounded-xl hover:bg-gray-50 transition-all duration-300 group relative"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  sizes="(max-width: 768px) 80px, 120px"
                  className="object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
