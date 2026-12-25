"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Wrench,
  Store,
  Navigation,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { branches, Branch } from "@/lib/data/branches";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function BranchNetwork() {
  const [filterService, setFilterService] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredBranches = branches.filter(
    (branch) => !filterService || branch.can_service
  );

  const simulateFindLocation = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const el = document.getElementById("branches");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 1000);
  };

  return (
    <section id="branches" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tighter mb-4 leading-none">
              JARINGAN <span className="text-[#1c69d4]">BEKASI.</span>
            </h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[11px] mb-6 block">
              STANDAR LAYANAN TERPADU DI SELURUH CABANG SRB MOTOR & SSM
            </p>
            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-50">
              <button
                onClick={simulateFindLocation}
                disabled={loading}
                className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#1c69d4] transition-all disabled:opacity-50 cursor-pointer"
              >
                <Navigation
                  size={12}
                  className={loading ? "animate-spin" : ""}
                />
                {loading ? "MENCARI..." : "CABANG TERDEKAT"}
              </button>
              <label className="inline-flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={filterService}
                    onChange={(e) => setFilterService(e.target.checked)}
                  />
                  <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-[#1c69d4] transition-all"></div>
                  <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full peer-checked:translate-x-4 transition-all"></div>
                </div>
                <span className="text-[10px] font-black text-gray-400 group-hover:text-black uppercase tracking-widest transition-colors">
                  HANYA WORKSHOP
                </span>
              </label>
            </div>
          </div>
        </div>

        <BranchGrid branches={filteredBranches} />
      </div>
    </section>
  );
}

function BranchGrid({ branches }: { branches: Branch[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
      <AnimatePresence mode="popLayout">
        {branches.map((branch) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            key={branch.code}
            className="relative group flex flex-col"
          >
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#1c69d4] opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

            <div className="bg-gray-50/50 p-8 border border-gray-150 group-hover:bg-white group-hover:shadow-[20px_20px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 flex-grow">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white border border-gray-150 text-black">
                  {branch.can_service ? (
                    <Wrench size={18} />
                  ) : (
                    <Store size={18} />
                  )}
                </div>
                {branch.is_main_branch && (
                  <span className="text-[8px] font-black bg-black text-white px-3 py-1 uppercase tracking-widest">
                    PUSAT
                  </span>
                )}
              </div>

              <h4 className="text-xl font-black text-black uppercase tracking-tighter mb-4 leading-tight group-hover:text-[#1c69d4] transition-colors">
                {branch.name}
              </h4>

              <div className="space-y-4 mb-8">
                <div className="flex gap-3">
                  <MapPin size={12} className="text-gray-400 shrink-0 mt-1" />
                  <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                    {branch.address}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={12} className="text-gray-400 shrink-0" />
                  <a
                    href={`tel:${branch.phone}`}
                    className="text-[10px] font-bold text-gray-800 hover:text-[#1c69d4] font-mono tracking-tight"
                  >
                    {branch.phone}
                  </a>
                </div>
                {branch.operational_hours && (
                  <div className="flex items-start gap-3">
                    <Clock
                      size={12}
                      className="text-gray-400 shrink-0 mt-0.5"
                    />
                    <div className="text-[10px] font-medium text-gray-600">
                      <span>{branch.operational_hours.time}</span>
                      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                        {branch.operational_hours.days}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                <a
                  href={branch.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 border border-gray-200 text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                >
                  <ExternalLink size={10} /> MAPS
                </a>
                {branch.whatsapp && (
                  <a
                    href={`https://wa.me/${branch.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 bg-[#25D366]/10 text-[#25D366] text-[9px] font-black uppercase tracking-widest hover:bg-[#25D366] hover:text-white transition-all border border-transparent hover:border-[#25D366]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" /> CHAT
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
