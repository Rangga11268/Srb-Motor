"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function QuickSearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      router.push(`/gallery?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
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
  );
}
