"use client";

import { useState } from "react";
import Link from "next/link";
import { UserCheck, ChevronDown, Globe } from "lucide-react";

export default function PortfolioMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500 text-xs sm:text-sm font-semibold text-white transition cursor-pointer"
        aria-label="পোর্টফোলিও মেনু"
      >মুজাহিদুল ইসলাম
        <UserCheck className="w-4 h-4 text-amber-400" />
        <span>পোর্টফোলিও</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180 text-amber-400" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 pt-2 w-60 z-50">
          <div className="rounded-2xl bg-slate-900/95 backdrop-blur-md border border-slate-700 shadow-2xl p-1.5 space-y-1">
            <Link
              href="/bio-bn"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-amber-500/15 text-slate-200 hover:text-amber-300 transition group"
            >
              <span className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs shrink-0">
                Bn
              </span>
              <div>
                <div className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300">
                  পোর্টফোলিও মুজাহিদুল বাংলা
                </div>
                <div className="text-[11px] text-slate-400">
                  সম্পূর্ণ বাংলা বায়োডাটা
                </div>
              </div>
            </Link>

            <Link
              href="/bio-en"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-sky-500/15 text-slate-200 hover:text-sky-300 transition group"
            >
              <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-xs shrink-0">
              En
              </span>
              <div>
                <div className="text-xs sm:text-sm font-bold text-white group-hover:text-sky-300">
                  পোর্টফোলিও মুজাহিদুল ইংলিশ
                </div>
                <div className="text-[11px] text-slate-400">
                  English CV & Portfolio
                </div>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}