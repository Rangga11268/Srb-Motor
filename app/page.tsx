import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickSearchBar } from "@/components/home/QuickSearchBar";
import { BrandsSection } from "@/components/home/BrandsSection";
import { PopularMotorsSection } from "@/components/home/PopularMotorsSection";
import { PurchaseGuide } from "@/components/home/PurchaseGuide";
import { FinancingPartners } from "@/components/home/FinancingPartners";
import { DigitalShowroomCta } from "@/components/home/DigitalShowroomCta";
import { ShowroomLocation } from "@/components/home/ShowroomLocation";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { ContactBanner } from "@/components/home/ContactBanner";

const dealerJsonLd = {
  "@context": "https://schema.org",
  "@type": "MotorcycleDealer",
  name: "SRB Motors Bekasi",
  url: "https://srb-motor.vercel.app",
  image: "https://srb-motor.vercel.app/assets/icon/logo-trans.webp",
  telephone: "+628978638849",
  email: "srbmotorsbekasi@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bekasi",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  sameAs: [
    "https://wa.me/628978638849",
    "https://www.tiktok.com/@srb.motors",
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#262626] font-sans antialiased overflow-x-hidden selection:bg-[#1c69d4] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dealerJsonLd) }}
      />
      <Navbar />
      <HeroSection />

      {/* QUICK SEARCH SECTION (Sharp Block) */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3 space-y-2">
            <h3 className="text-2xl font-light uppercase tracking-tight text-[#262626]">
              Pencarian Cepat
            </h3>
            <p className="text-[#757575] text-sm">Temukan unit spesifik</p>
          </div>
          <QuickSearchBar />
        </div>
      </section>

      <BrandsSection />
      <PopularMotorsSection />
      <PurchaseGuide />
      <FinancingPartners />
      <DigitalShowroomCta />
      <ShowroomLocation />
      <TrustIndicators />
      <ContactBanner />

      <Footer />
    </main>
  );
}
