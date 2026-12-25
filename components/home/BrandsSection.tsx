import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const brands = [
  {
    name: "Honda",
    logo: "/assets/img/honda/Honda-Beat-Sporty-Deluxe-SmartKey-Matte-Black.webp",
    available: true,
  },
  {
    name: "Yamaha",
    logo: "/assets/img/yamaha/aerox_155.webp",
    available: true,
  },
];

export function BrandsSection() {
  return (
    <section className="py-24 bg-[#f4f4f4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-light text-[#262626] uppercase tracking-tight">
              Merek <span className="font-bold">Unggulan</span>
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-[#1c69d4] font-bold uppercase text-xs tracking-widest hover:text-[#0653b6] transition-colors flex items-center gap-2"
          >
            Eksplorasi Katalog <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {brands.map((brand, index) => (
            <Link
              key={index}
              href={`/gallery`}
              className={`relative group p-12 bg-white border border-gray-200 transition-colors duration-300 flex flex-col items-center justify-center min-h-[300px] overflow-hidden rounded-none ${
                !brand.available ? "opacity-50" : "hover:border-[#262626]"
              }`}
            >
              <div className="absolute inset-0 bg-[#f9f9f9] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-in-out z-0"></div>
              <div className="relative z-10 lg:w-64 lg:h-48 w-40 h-32 mb-8 flex items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 768px) 160px, 256px"
                  className="object-contain transition-all duration-300 drop-shadow-2xl"
                  loading="lazy"
                />
              </div>
              <h3 className="relative z-10 text-2xl font-light text-[#262626] uppercase tracking-widest">
                {brand.name}
              </h3>

              {!brand.available && (
                <div className="absolute top-6 left-6 bg-black text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-none">
                  Stok Kosong
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
