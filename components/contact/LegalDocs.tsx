"use client";

import { useState } from "react";
import { FileCheck } from "lucide-react";
import { LegalSection } from "./support";

export function LegalDocs({
  title,
  sections,
}: {
  title: string;
  sections: LegalSection[];
}) {
  const [localActiveSection, setLocalActiveSection] = useState(
    sections[0]?.h || ""
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-100 pb-8">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-black">
            {title}
          </h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">
            Pusat Dokumentasi Hukum SRB Motor • Terakhir Diperbarui: 1 April 2026
          </p>
        </div>
        <button className="flex items-center gap-3 px-6 py-3 border border-black text-black font-black uppercase tracking-widest text-[10px] hover:bg-black hover:text-white transition-all group cursor-pointer">
          <FileCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />{" "}
          VERSI CETAK (PDF)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
        <div className="lg:col-span-4">
          <div className="sticky top-44 space-y-4">
            <p className="text-[10px] font-bold text-[#1c69d4] uppercase tracking-[0.2em] mb-6">
              DAFTAR ISI DOKUMEN
            </p>
            <nav className="space-y-2">
              {sections.map((section, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setLocalActiveSection(section.h);
                    const el = document.getElementById(`section-${idx}`);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest transition-all border-l-2 cursor-pointer ${
                    localActiveSection === section.h
                      ? "border-[#1c69d4] bg-blue-50/30 text-[#1c69d4]"
                      : "border-gray-100 text-gray-400 hover:border-gray-300 hover:text-gray-600"
                  }`}
                >
                  Pasal {idx + 1}: {section.h}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-12">
          {sections.map((section, i) => (
            <section
              key={i}
              id={`section-${i}`}
              className={`p-8 md:p-10 border transition-all duration-500 ${
                localActiveSection === section.h
                  ? "border-[#1c69d4] bg-white shadow-xl shadow-blue-100/20"
                  : "border-gray-100 bg-white"
              }`}
              onMouseEnter={() => setLocalActiveSection(section.h)}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`p-3 rounded-none transition-colors ${
                    localActiveSection === section.h
                      ? "bg-[#1c69d4] text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {section.icon || <FileCheck className="w-5 h-5" />}
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#1c69d4] tracking-[0.2em] uppercase">
                    PASAL {i + 1}
                  </span>
                  <h3 className="text-xl font-black text-black uppercase tracking-tight">
                    {section.h}
                  </h3>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 font-light leading-relaxed uppercase tracking-wide">
                  {section.p}
                </p>
                {section.list && (
                  <ul className="space-y-3 pt-4">
                    {section.list.map((li, liIdx) => (
                      <li
                        key={liIdx}
                        className="flex gap-3 text-[11px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed"
                      >
                        <span className="text-[#1c69d4]">•</span>
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
