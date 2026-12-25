"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BranchNetwork } from "@/components/about/BranchNetwork";
import { motion } from "framer-motion";

const stats = [
  { label: "UNIT TERJUAL", value: "500+" },
  { label: "KEPUASAN", value: "99%" },
  { label: "TAHUN BERDIRI", value: "5" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#262626] font-sans antialiased overflow-x-hidden">
      <Navbar />

      <div className="flex-grow pt-28 bg-white">
        {/* HERO SECTION - BLACK */}
        <section className="bg-black text-white py-24 border-b border-gray-800 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1c69d4] mb-8">
              <Link href="/" className="hover:text-white transition-colors">
                HOME
              </Link>
              <span className="text-gray-700">/</span>
              <span className="text-gray-400">TENTANG KAMI</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                  MENGUBAH <br />
                  <span className="text-[#1c69d4]">STANDAR.</span>
                </h1>
                <p className="text-xl text-gray-400 font-light max-w-lg italic">
                  &quot;SRB Motor bukan sekadar dealer. Kami adalah kurator
                  kendaraan roda dua yang menetapkan tolok ukur baru dalam
                  kualitas, transparansi, dan layanan distribusi purna-jual.&quot;
                </p>
              </motion.div>
              <div className="hidden lg:block relative h-[300px]">
                <div className="absolute inset-0 bg-[#1c69d4] blur-3xl opacity-20 transform -rotate-12 translate-x-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 w-full h-full flex items-center justify-center z-10">
                  <div className="p-12 border border-gray-800 bg-black/40 backdrop-blur-sm grayscale hover:grayscale-0 transition-all duration-700">
                    <Image
                      src="/assets/icon/logo-trans.webp"
                      alt="SRB Motor Logo"
                      width={128}
                      height={128}
                      className="h-32 w-auto object-contain opacity-80"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="bg-gray-100 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-300">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="py-12 px-6 flex flex-col justify-center items-center text-center"
                >
                  <div className="text-5xl font-black text-black tracking-tighter mb-2">
                    {stat.value}
                  </div>
                  <p className="text-[#1c69d4] font-bold uppercase tracking-widest text-[11px]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* DYNAMIC BRANCH NETWORK SECTION */}
        <BranchNetwork />

        {/* Filosofi Section */}
        <section className="bg-white py-24 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="w-12 h-1 bg-black"></span>
                <h2 className="text-3xl font-black text-black uppercase tracking-tighter">
                  FILOSOFI KAMI
                </h2>
              </div>
              <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
                <p>
                  Didirikan atas satu keyakinan mendasar: proses akuisisi kendaraan
                  bermotor seharusnya presisi, logis, dan sepenuhnya transparan.
                </p>
                <p>
                  Sebagai mitra terverifikasi SSM, kami memadukan standarisasi
                  korporat dengan kelincahan dealer independen.
                </p>
                <p className="text-black font-bold uppercase tracking-widest text-[12px] pt-4">
                  &quot;KAMI TIDAK MENJUAL KENDARAAN. KAMI MENJUAL
                  KEPASTIAN.&quot;
                </p>
              </div>
            </div>
            <div className="bg-black aspect-video relative overflow-hidden group">
              <Image
                src="/assets/img/about-us.webp"
                alt="About SRB"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="w-full h-full object-cover opacity-60 grayscale group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-8 border border-white/20 backdrop-blur-md">
                  <span className="text-white font-black text-4xl uppercase tracking-widest">
                    EST. 2023
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FULL WIDTH CTA */}
        <section className="bg-[#1c69d4] text-white py-24">
          <div className="max-w-4xl mx-auto text-center px-6 lg:px-12 space-y-10">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none italic text-white">
              BUKTIKAN KENDALI MUTU KAMI <br />
              <span className="text-black">SECARA LANGSUNG.</span>
            </h2>
            <div className="flex flex-row gap-4 justify-center">
              <Link
                href="/gallery"
                className="px-8 py-5 bg-black text-white font-bold uppercase tracking-[0.2em] text-[12px] hover:bg-white hover:text-black transition-colors shadow-2xl cursor-pointer"
              >
                AKSES KATALOG
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
