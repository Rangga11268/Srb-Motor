"use client";

import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";
import {
  creditTimeline,
  cashTimeline,
  cashAdvantages,
  formBody,
} from "./support";

export function OrderGuide({
  guideType,
  setGuideType,
  copied,
  handleCopyForm,
}: {
  guideType: "credit" | "cash";
  setGuideType: (v: "credit" | "cash") => void;
  copied: boolean;
  handleCopyForm: () => void;
}) {
  const activeTimeline = guideType === "credit" ? creditTimeline : cashTimeline;

  return (
    <div className="space-y-16">
      {/* Header Introduction */}
      <div className="max-w-2xl space-y-4">
        <h2 className="text-3xl font-black uppercase tracking-tighter text-black leading-tight">
          ALUR PEMESANAN UNIT <span className="text-[#1c69d4]">MANUAL</span>
        </h2>
        <p className="text-xs text-gray-500 font-bold uppercase tracking-[0.2em] leading-loose max-w-lg">
          Prosedur kepemilikan unit di SRB Motor dirancang secara kekeluargaan, fleksibel, aman, dan tanpa birokrasi berbelit.
        </p>
      </div>

      {/* Tab Toggle */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setGuideType("credit")}
          className={cn(
            "py-4 px-6 font-sans font-bold text-xs uppercase tracking-widest border-b-2 transition-all cursor-pointer",
            guideType === "credit"
              ? "border-[#1c69d4] text-[#1c69d4] font-black"
              : "border-transparent text-gray-400 hover:text-black"
          )}
        >
          Pembelian Kredit
        </button>
        <button
          onClick={() => setGuideType("cash")}
          className={cn(
            "py-4 px-6 font-sans font-bold text-xs uppercase tracking-widest border-b-2 transition-all cursor-pointer",
            guideType === "cash"
              ? "border-[#1c69d4] text-[#1c69d4] font-black"
              : "border-transparent text-gray-400 hover:text-black"
          )}
        >
          Pembelian Tunai (Cash)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Timeline */}
        <div className="lg:col-span-7 space-y-20 relative">
          <div className="absolute left-[39px] top-10 bottom-10 w-px bg-gray-100 lg:block hidden"></div>

          {activeTimeline.map((item, i) => (
            <div
              key={i}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 group last:pb-0"
            >
              {/* Step Marker */}
              <div className="lg:col-span-2 flex flex-col items-center">
                <div className="w-20 h-20 bg-white border-2 border-gray-100 flex items-center justify-center text-black font-black text-2xl group-hover:border-[#1c69d4] group-hover:bg-[#1c69d4] group-hover:text-white transition-all duration-500 z-10">
                  {item.step}
                </div>
              </div>

              {/* Content Card */}
              <div className="lg:col-span-10 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="p-4 bg-gray-50 text-[#1c69d4] group-hover:bg-blue-50 transition-colors inline-block w-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-black uppercase tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="space-y-6 bg-gray-50/50 p-6 border border-gray-150 group-hover:border-blue-100 transition-colors">
                  {/* Checklist Customer */}
                  <div className="space-y-4">
                    <p className="text-[9px] font-black text-[#1c69d4] uppercase tracking-[0.2em] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#1c69d4] rounded-full"></span>{" "}
                      TINDAKAN PELANGGAN
                    </p>
                    <ul className="space-y-3">
                      {item.customer.map((li, liIdx) => (
                        <li
                          key={liIdx}
                          className="flex gap-3 text-[11px] font-bold text-gray-600 uppercase tracking-widest leading-relaxed"
                        >
                          <div className="w-1 h-3.5 bg-gray-200 mt-0.5 shrink-0"></div>
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Checklist SRB */}
                  <div className="space-y-4 pt-4 border-t border-gray-150">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>{" "}
                      PROSES INTERNAL SRB
                    </p>
                    <p className="text-[10px] font-medium text-gray-500 italic leading-loose uppercase tracking-wider">
                      &quot;{item.srb}&quot;
                    </p>
                    {item.require && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {item.require.map((req, rIdx) => (
                          <span
                            key={rIdx}
                            className="px-2.5 py-1 bg-white border border-gray-200 text-[8px] font-black uppercase tracking-widest text-[#1c69d4]"
                          >
                            {req}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          {guideType === "credit" ? (
            <div className="bg-white border-2 border-black p-6 md:p-8 rounded-none shadow-[12px_12px_0px_0px_rgba(28,105,212,0.1)] space-y-6">
              <div className="flex justify-between items-center border-b border-black pb-4">
                <h4 className="font-sans font-black text-sm uppercase tracking-wider text-black">
                  FORM PENGAJUAN KREDIT
                </h4>
                <button
                  onClick={handleCopyForm}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-[#1c69d4] hover:text-white text-gray-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer rounded-none"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? "Tersalin" : "Salin Form"}
                </button>
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed">
                *Salin formulir di bawah ini, isi data Anda, lalu kirimkan langsung via WhatsApp ke admin kami untuk memulai verifikasi cepat.
              </p>
              <div className="bg-gray-50 p-4 border border-gray-200 max-h-[400px] overflow-y-auto rounded-none font-mono text-[10px] text-gray-700 whitespace-pre leading-relaxed select-all">
                {formBody}
              </div>
            </div>
          ) : (
            <div className="bg-white border-2 border-black p-6 md:p-8 rounded-none shadow-[12px_12px_0px_0px_rgba(28,105,212,0.1)] space-y-6">
              <h4 className="font-sans font-black text-sm uppercase tracking-wider text-black border-b border-black pb-4">
                KEUNTUNGAN CASH / TUNAI
              </h4>
              <div className="space-y-6">
                {cashAdvantages.map((adv, aIdx) => (
                  <div key={aIdx} className="space-y-2">
                    <span className="text-[10px] font-black text-[#1c69d4] uppercase tracking-wider block">
                      {`// ${adv.title}`}
                    </span>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed uppercase tracking-wider">
                      {adv.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
