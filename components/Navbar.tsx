"use client";

import React from "react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#090a0f]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-10">
          <a href="#" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white">
            <span>emotion</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#analyzer" className="hover:text-white transition-colors">
              Analyzer
            </a>
            <a href="#emotions" className="hover:text-white transition-colors">
              Emotions
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              How it works
            </a>
          </nav>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <a
            href="#analyzer"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-200 transition-colors shadow-xs"
          >
            Try it now
          </a>
        </div>
      </div>
    </header>
  );
}
