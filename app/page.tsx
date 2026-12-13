"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotorCard } from "@/components/ui/MotorCard";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { motors } from "@/lib/motor-data";
import {
  ChevronRight,
  Star,
  ShieldCheck,
  Truck,
  Clock,
  ArrowRight,
  Search,
  MapPin,
  Bike,
  MessageCircle,
  Gauge,
  Users,
  Award,
  Navigation,
} from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mapActive, setMapActive] = useState(false);
  const router = useRouter();

  const brandLogos = {
    Honda: "/assets/img/honda/Honda-Beat-Sporty-Deluxe-SmartKey-Matte-Black.webp",
    Yamaha: "/assets/img/yamaha/aerox_155.webp",
  };

  const brands = [
    {
      name: "Honda",
      logo: brandLogos.Honda,
      available: true,
    },
    {
      name: "Yamaha",
      logo: brandLogos.Yamaha,
      available: true,
    },
  ];

  // Pick popular units to display
  const popularMotors = [
    motors.find((m) => m.id === "yamaha-nmax"),
    motors.find((m) => m.id === "honda-pcx-160-cbs"),
    motors.find((m) => m.id === "yamaha-aerox-standard"),
    motors.find((m) => m.id === "honda-vario-125-cbs-iss"),
    motors.find((m) => m.id === "yamaha-grand-filano"),
    motors.find((m) => m.id === "honda-genio-cbs-sp"),
    motors.find((m) => m.id === "yamaha-fazzio"),
    motors.find((m) => m.id === "honda-beat-smartkey"),
  ].filter(Boolean) as typeof motors;

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      router.push(`/gallery?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };


  return (
    <main className="min-h-screen bg-white text-[#262626] font-sans antialiased overflow-x-hidden selection:bg-[#1c69d4] selection:text-white">
      <Navbar />

      {/* HERO SLIDER SECTION (Cinematic Style) */}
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

      {/* QUICK SEARCH SECTION (Sharp Block) */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3 space-y-2">
            <h3 className="text-2xl font-light uppercase tracking-tight text-[#262626]">
              Pencarian Cepat
            </h3>
            <p className="text-[#757575] text-sm">Temukan unit spesifik</p>
          </div>
          <div className="flex-1 w-full max-w-2xl">
            <div className="flex flex-col sm:flex-row shadow-sm border border-gray-300 rounded-none bg-white">
              <div className="flex-1 flex items-center px-4 py-2">
                <Search className="w-5 h-5 text-[#b0b0b0] mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearchSubmit();
                  }}
                  placeholder="Cth: NMAX, Beat, PCX..."
                  className="w-full border-none focus:ring-0 text-base text-[#262626] bg-transparent py-3 placeholder:text-[#bbbbbb] font-sans outline-none"
                />
              </div>
              <button
                onClick={handleSearchSubmit}
                className="px-8 py-4 bg-[#1c69d4] hover:bg-[#0653b6] text-white font-bold uppercase text-xs tracking-widest transition-colors rounded-none cursor-pointer"
              >
                Cari Unit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER BAR (High Contrast) */}
      <section className="bg-[#111111] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              {
                label: "Unit Terjual",
                value: "10.000+",
                icon: <Bike className="w-5 h-5 text-[#1c69d4]" />,
              },
              {
                label: "Teknisi Ahli",
                value: "25+",
                icon: <Award className="w-5 h-5 text-[#1c69d4]" />,
              },
              {
                label: "Pelanggan Puas",
                value: "8.500+",
                icon: <Users className="w-5 h-5 text-[#1c69d4]" />,
              },
              {
                label: "Tahun Pengalaman",
                value: "12 Tahun",
                icon: <Clock className="w-5 h-5 text-[#1c69d4]" />,
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center md:items-start gap-3"
              >
                <div className="flex items-center gap-3">
                  {stat.icon}
                  <span className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase">
                    {stat.value}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEREK UNGGULAN SECTION (Zero border radius) */}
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

      {/* POPULAR MOTORS (Sharp Geometry, Tight Layout) */}
      <section className="py-24 bg-white border-t border-gray-200">
        <div className="max-w-full mx-auto px-6 lg:px-12 xl:px-24">
          <div className="mb-16">
            <h2 className="text-4xl font-light text-[#262626] uppercase tracking-tight">
              Unit <span className="font-bold">Populer</span>
            </h2>
          </div>

          {popularMotors.length === 0 ? (
            <div className="text-center py-24 bg-gray-50 border border-gray-200 rounded-none">
              <p className="text-[#757575] uppercase text-sm font-bold tracking-widest">
                Data belum tersedia
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {popularMotors.slice(0, 8).map((motor) => (
                <div key={motor.id}>
                  <MotorCard motor={motor} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PURCHASE GUIDE / WORKFLOW (Sharp Geometry) */}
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
            {[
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
            ].map((item, idx) => (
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

      {/* FINANCING PARTNERS (Credibility) */}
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
              {[
                { name: "ADIRA", src: "/assets/img/adira.webp" },
                { name: "FIF", src: "/assets/img/fif.webp" },
                { name: "OTO", src: "/assets/img/oto.webp" },
                { name: "MUF", src: "/assets/img/muf.webp" },
                { name: "BAF", src: "/assets/img/baf.webp" },
              ].map((partner) => (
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

      {/* CUSTOMER REVIEWS (Social Proof) */}
      <section className="py-32 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-[#1c69d4] font-black text-[10px] tracking-[0.4em] uppercase block">
                EVIDENCE OF EXCELLENCE
              </span>
              <h2 className="text-5xl font-black text-[#262626] uppercase tracking-tighter leading-none">
                APA KATA <span className="text-gray-400">MEREKA?</span>
              </h2>
            </div>
            <div className="flex items-center gap-4 border border-gray-200 bg-white p-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-[11px] font-black text-[#262626] uppercase tracking-[0.2em]">
                Rating Rata-rata 4.9/5
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Andi Saputra",
                date: "2 minggu lalu",
                text: "Pelayanan sangat cepat. Kredit disetujui dalam hitungan jam dan unit langsung dikirim besoknya. Rekomendasi sekali!",
              },
              {
                name: "Siti Rahma",
                date: "1 bulan lalu",
                text: "Motor Honda PCX saya sampai dengan mulus. Teknisi servis di SRB juga sangat detail saat menjelaskan perawatan pertama.",
              },
              {
                name: "Budi Hermawan",
                date: "3 bulan lalu",
                text: "Harga paling jujur dibanding dealer lain yang sudah saya kunjungi. Bonusnya juga banyak. Terima kasih SRB Motor!",
              },
            ].map((review, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 p-10 hover:shadow-xl transition-all h-full flex flex-col group"
              >
                <div className="flex text-[#1c69d4] mb-8 group-hover:scale-110 transition-transform duration-300">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 font-medium italic text-base leading-relaxed mb-8 flex-grow">
                  &quot;{review.text}&quot;
                </p>
                <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h5 className="font-black text-[#262626] uppercase text-[12px] tracking-widest">
                      {review.name}
                    </h5>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                      {review.date}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-gray-100 flex items-center justify-center text-gray-400 font-black text-xs uppercase">
                    SRB
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL SHOWROOM CTA (Cinematic High-Impact) */}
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
            </motion.div>

            {/* Mockup Poster Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative w-full max-w-5xl aspect-[16/10] overflow-hidden border border-zinc-800 bg-zinc-950/50 p-2 md:p-4 shadow-[0_0_80px_rgba(28,105,212,0.15)] group/poster"
            >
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
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href="/gallery"
                className="inline-flex items-center gap-6 px-16 py-6 bg-white text-black hover:bg-[#1c69d4] hover:text-white transition-all duration-500 font-black text-[12px] tracking-[0.3em] uppercase group/btn relative overflow-hidden shadow-[0_0_50px_rgba(28,105,212,0.3)] hover:shadow-[0_0_80px_rgba(28,105,212,0.6)]"
              >
                <span className="relative z-10">EKSPLORASI SELURUH MODEL</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-3 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-in-out"></div>
              </Link>
            </motion.div>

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

      {/* SHOWROOM LOCATION SECTION (Sleek dark theme styled map) */}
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
                Silakan datang langsung ke showroom utama kami untuk melihat berbagai unit Honda & Yamaha secara langsung, berkonsultasi mengenai promo kredit, atau melakukan transaksi pembelian secara langsung.
              </p>
              
              <div className="space-y-6 pt-4 border-t border-zinc-900">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-[#1c69d4] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1c69d4] mb-1">
                      Alamat Lengkap
                    </h4>
                    <p className="text-sm text-zinc-300 font-light leading-relaxed uppercase">
                      Jl. Lori Sakti No.22, RT.001/RW.001, Kaliabang Tengah, Kec. Bekasi Utara, Kota Bks, Jawa Barat 17125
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
              <div 
                className="relative w-full h-[450px] border border-zinc-800 shadow-[0_0_60px_rgba(28,105,212,0.1)] bg-zinc-950 p-2 md:p-3 overflow-hidden group"
                onMouseLeave={() => setMapActive(false)}
              >
                {/* Decorative border overlays */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#1c69d4] z-20 pointer-events-none group-hover:scale-[1.1] transition-transform" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#1c69d4] z-20 pointer-events-none group-hover:scale-[1.1] transition-transform" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#1c69d4] z-20 pointer-events-none group-hover:scale-[1.1] transition-transform" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#1c69d4] z-20 pointer-events-none group-hover:scale-[1.1] transition-transform" />
                
                {/* Interactive Click-to-Activate Map Overlay */}
                {!mapActive && (
                  <div 
                    onClick={() => setMapActive(true)}
                    className="absolute inset-0 bg-black/45 hover:bg-black/25 transition-colors z-10 flex flex-col items-center justify-center cursor-pointer text-white p-4 text-center"
                  >
                    <div className="px-6 py-3 bg-zinc-950 border border-zinc-800 text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2.5 shadow-2xl backdrop-blur-sm select-none">
                      <Navigation className="w-3.5 h-3.5 text-[#1c69d4] animate-pulse" />
                      Klik untuk interaksi peta
                    </div>
                  </div>
                )}

                {/* Embedded Styled Map Iframe */}
                <div className="w-full h-full relative overflow-hidden grayscale contrast-[1.1] invert opacity-80 group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0 transition-all duration-700">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4623780824445!2d107.0002294108153!3d-6.202572560735418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6989612b68d3c1%3A0xa345594d8a856780!2sSRB%20Motor%20Bekasi!5e0!3m2!1sid!2sid!4v1781607811201!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, pointerEvents: mapActive ? "auto" : "none" }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS SECTION (Strict black on white) */}
      <section className="py-24 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-16 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-800">
            {[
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
            ].map((item, idx) => (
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

      {/* CONTACT / FOOTER BANNER */}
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

      <Footer />
    </main>
  );
}
