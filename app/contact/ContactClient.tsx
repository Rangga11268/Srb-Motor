"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import { FaqTab } from "@/components/contact/FaqTab";
import { OrderGuide } from "@/components/contact/OrderGuide";
import { LegalDocs } from "@/components/contact/LegalDocs";
import { Showroom } from "@/components/contact/Showroom";
import {
  supportTabs,
  formText,
  termsSections,
  privacySections,
} from "@/components/contact/support";

export default function ContactPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("faq");
  const [guideType, setGuideType] = useState<"credit" | "cash">("credit");
  const [copied, setCopied] = useState(false);

  const handleCopyForm = () => {
    navigator.clipboard.writeText(formText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="bg-white min-h-screen pt-28 text-[#262626] font-sans antialiased overflow-x-hidden">
      <Navbar />

      {/* UNIFIED HERO */}
      <section className="bg-black text-white pt-12 pb-24 border-b border-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#1c69d4] opacity-10 pointer-events-none blur-[100px] -translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1c69d4] mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              HOME
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-700" />
            <span className="text-gray-500">SUPPORT CENTER</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                APAKAH ADA YANG <br />
                BISA KAMI <span className="text-[#1c69d4]">BANTU?</span>
              </h1>
            </div>

            <div className="relative group w-full max-w-md ml-auto">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="KATA KUNCI PENCARIAN..."
                  className="w-full bg-transparent border-0 border-b-2 border-gray-800 py-4 pl-0 pr-12 focus:border-[#1c69d4] focus:ring-0 outline-none transition-all text-white font-black uppercase tracking-widest placeholder-gray-700"
                />
                <Search className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-700 w-6 h-6 group-focus-within:text-[#1c69d4] transition-colors animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TABBED NAVIGATION */}
      <div className="border-b border-gray-100 sticky top-[72px] bg-white z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex overflow-x-auto no-scrollbar gap-8">
            {supportTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-6 whitespace-nowrap text-[11px] font-black uppercase tracking-[0.2em] relative transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "text-black"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <span className="flex items-center gap-3">
                  {tab.id === activeTab && (
                    <span className="w-1.5 h-1.5 bg-[#1c69d4] rounded-full"></span>
                  )}
                  {tab.label}
                </span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTabSupport"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-[#1c69d4]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "faq" && (
              <FaqTab searchQuery={searchQuery} openFaq={openFaq} setOpenFaq={setOpenFaq} />
            )}
            {activeTab === "guide" && (
              <OrderGuide
                guideType={guideType}
                setGuideType={setGuideType}
                copied={copied}
                handleCopyForm={handleCopyForm}
              />
            )}
            {activeTab === "terms" && (
              <LegalDocs title="SYARAT & KETENTUAN" sections={termsSections} />
            )}
            {activeTab === "privacy" && (
              <LegalDocs title="KEBIJAKAN PRIVASI" sections={privacySections} />
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {activeTab === "faq" && <Showroom />}

      <Footer />
    </main>
  );
}
