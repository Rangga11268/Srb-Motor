"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { faqs, supportChannels } from "./support";

export function FaqTab({
  searchQuery,
  openFaq,
  setOpenFaq,
}: {
  searchQuery: string;
  openFaq: string | null;
  setOpenFaq: (v: string | null) => void;
}) {
  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border border-gray-200">
        {supportChannels.map((channel, idx) => (
          <a
            key={idx}
            href={channel.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${channel.bg} ${channel.text} p-10 flex flex-col group cursor-pointer transition-all duration-500 ${channel.hoverBg}`}
          >
            <div className="mb-6">{channel.icon}</div>
            <h4 className="text-lg font-black uppercase tracking-tight mb-2">
              {channel.title}
            </h4>
            <p className={`font-light text-xs mb-8 ${channel.descClass || "opacity-80"}`}>
              {channel.desc}
            </p>
            <div className="mt-auto flex items-center justify-between">
              <span className={`font-bold text-[10px] uppercase tracking-widest ${channel.hoverText} transition-colors`}>
                {channel.value}
              </span>
              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
            </div>
          </a>
        ))}
      </div>

      <div className="space-y-12">
        {faqs.map((category, catIdx) => (
          <div key={catIdx}>
            <h3 className="text-[11px] font-bold text-[#1c69d4] uppercase tracking-[0.2em] mb-6 border-b border-gray-100 pb-2">
              {category.category}
            </h3>
            <div className="space-y-px bg-gray-100 border border-gray-100">
              {category.items.map((item, itemIdx) => {
                const key = `${catIdx}-${itemIdx}`;
                const isOpen = openFaq === key;
                if (
                  searchQuery &&
                  !item.q.toLowerCase().includes(searchQuery.toLowerCase()) &&
                  !item.a.toLowerCase().includes(searchQuery.toLowerCase())
                )
                  return null;
                return (
                  <div key={itemIdx} className="bg-white">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : key)}
                      className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors text-left cursor-pointer"
                    >
                      <span className="text-lg font-black text-black uppercase tracking-tight pr-8">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 flex-shrink-0 flex items-center justify-center border ${
                          isOpen
                            ? "border-[#1c69d4] bg-[#1c69d4] text-white"
                            : "border-gray-200 text-black"
                        } transition-colors`}
                      >
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-6 pt-0 text-gray-500 font-light leading-relaxed border-t border-gray-50 ml-6 text-sm">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
