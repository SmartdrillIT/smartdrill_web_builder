'use client';

import { useEffect, useMemo, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import anime from "animejs";
import {
  Search,
  SearchX,
  ChevronRight,
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MousePointerClick,
  MoveHorizontal,
} from "lucide-react";
import { BRANDS_DATA, MODELS } from "@/lib/catalog";
import type { PhoneModel } from "@/types/catalog";
import RepairModal from "@/components/repair/RepairModal";
import { useBodyScrollLock } from "@/hooks/useUi";
import { useLanguage } from "@/context/LanguageContext";

export default function BrandsSectionPremium() {
  const { t } = useLanguage();
  const content = t("brands");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [search, setSearch] = useState("");
  const [activeModel, setActiveModel] = useState<PhoneModel | null>(null);

  const brandsGridRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(activeModel !== null);

  useEffect(() => {
    if (!selectedBrand && brandsGridRef.current) {
      anime({
        targets: brandsGridRef.current.children,
        translateY: [30, 0],
        opacity: [0, 1],
        delay: anime.stagger(40, { start: 100 }),
        easing: 'easeOutElastic(1, .8)',
        duration: 800
      });
    }
  }, [selectedBrand]);

  const currentBrandData = useMemo(() => {
    return BRANDS_DATA.find(b => b.name === selectedBrand);
  }, [selectedBrand]);

  const brandModels = useMemo(
    () => (selectedBrand ? MODELS[selectedBrand] ?? [] : []),
    [selectedBrand]
  );

  const searchFiltered = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return brandModels;
    return brandModels.filter((m: PhoneModel) =>
      m.name.toLowerCase().includes(term)
    );
  }, [brandModels, search]);

  const yearCounts = useMemo(() => {
    return searchFiltered.reduce<Record<number, number>>((acc, m) => {
      acc[m.year] = (acc[m.year] || 0) + 1;
      return acc;
    }, {});
  }, [searchFiltered]);

  const availableYears = useMemo(
    () => Object.keys(yearCounts).map(Number).sort((a, b) => b - a),
    [yearCounts]
  );

  const effectiveYear: number | "all" =
    selectedYear !== "all" && yearCounts[selectedYear] ? selectedYear : "all";

  const groupedModels = useMemo(() => {
    const filtered =
      effectiveYear === "all"
        ? searchFiltered
        : searchFiltered.filter((m) => m.year === effectiveYear);
    return filtered
      .slice()
      .sort((a: PhoneModel, b: PhoneModel) => b.year - a.year)
      .reduce<Record<number, PhoneModel[]>>((acc, m) => {
        acc[m.year] = acc[m.year] || [];
        acc[m.year].push(m);
        return acc;
      }, {});
  }, [searchFiltered, effectiveYear]);

  const modelCount = useMemo(
    () => Object.values(groupedModels).reduce((total, list) => total + list.length, 0),
    [groupedModels]
  );

  return (
    <section className="bg-white dark:bg-[#0a0a0a] min-h-screen pt-24 md:pt-32 pb-16 px-6 transition-colors duration-500 font-sans selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto">

        {/* --- HEADER PRINCIPAL --- */}
        <AnimatePresence mode="wait">
          {!selectedBrand && (
            <motion.header 
              key="main-header"
              initial={false}
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
              className="mb-20 text-center max-w-4xl mx-auto"
            >
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[0.9]">
                {content.heroA} <br />
                <span className="text-zinc-500 dark:text-zinc-400">{content.heroB}</span>
              </h1>
            </motion.header>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!selectedBrand ? (
            <motion.div
              key="brands-grid"
              exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
            >
              <div className="md:hidden mb-6 flex items-center justify-center gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-center">
                <MousePointerClick className="h-4 w-4 shrink-0 text-zinc-900" />
                <p className="text-xs font-semibold leading-snug text-zinc-700">
                  {content.hintBrands}
                </p>
              </div>

              <div
                ref={brandsGridRef}
                className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
              >
                {BRANDS_DATA.map((brand) => (
                  <button
                    key={brand.name}
                    onClick={() => { setSelectedBrand(brand.name); setSelectedYear("all"); setSearch(""); }}
                    className="group relative flex aspect-square min-h-0 w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-zinc-50 dark:bg-[#161616] border border-zinc-200/50 dark:border-zinc-800/50 hover:border-zinc-400 hover:bg-white dark:hover:bg-[#1c1c1e] transition-all duration-500 active:scale-[0.97] md:hover:-translate-y-2 hover:shadow-2xl hover:shadow-zinc-900/15"
                  >
                    <span className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${brand.tint}`} />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white shadow-md md:hidden">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <span className={`relative flex h-full w-full items-center justify-center p-6 md:p-7 ${brand.logoClass}`}>
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        width={160}
                        height={160}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>
                    <span className="absolute bottom-4 text-xs font-bold uppercase tracking-widest text-zinc-600 opacity-100 translate-y-0 transition-all duration-300 md:bottom-6 md:text-zinc-400 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:text-zinc-900 dark:md:group-hover:text-white">
                      {brand.name}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="models-list"
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="w-full relative"
            >
              <div className="static md:sticky md:top-[5rem] z-40 mb-12">
                <div className="rounded-[1.75rem] border border-zinc-200/70 bg-white/85 dark:bg-[#111]/85 backdrop-blur-2xl px-4 py-3.5 sm:px-5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">

                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <button
                        onClick={() => { setSelectedBrand(null); setSelectedYear("all"); setSearch(""); }}
                        aria-label={content.backToBrands}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200/80 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 transition-colors"
                      >
                        <ArrowLeft className="h-[1.1rem] w-[1.1rem]" />
                      </button>

                      {currentBrandData && (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-zinc-200/70 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950">
                          <Image
                            src={currentBrandData.logo}
                            alt={selectedBrand ?? ""}
                            width={44}
                            height={44}
                            className={`h-full w-full object-contain ${currentBrandData.logoClass}`}
                          />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          {selectedBrand}
                        </p>
                        <div className="flex items-center gap-2">
                          <h2 className="truncate text-lg font-bold leading-tight text-zinc-900 dark:text-white">
                            {content.available}
                          </h2>
                          <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                            {modelCount} {content.models}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="relative w-full sm:w-[19.5rem] lg:w-[22rem] sm:shrink-0">
                      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input
                        type="text"
                        placeholder={content.search}
                        aria-label={content.search}
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setSelectedYear("all"); }}
                        className="w-full rounded-2xl border border-zinc-200/70 bg-zinc-50 py-2.5 pl-11 pr-10 text-sm font-medium text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/15 transition-all dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                      />
                      {search && (
                        <button
                          onClick={() => setSearch("")}
                          aria-label={content.clearSearch}
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              </div>

              <div className="md:hidden mb-6 flex items-center justify-center gap-1.5 text-[0.68rem] font-semibold">
                <span className="flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-emerald-700">
                  <Check className="h-3 w-3" />
                  {content.stepBrand}
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span className="flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-blue-700">
                  {content.stepModel}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                <span className="flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1.5 text-violet-700">
                  {content.stepDiagnosis}
                </span>
              </div>

              <div className="md:hidden mb-8 flex items-center gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                <MousePointerClick className="h-4 w-4 shrink-0 text-zinc-900" />
                <p className="text-xs font-semibold leading-snug text-zinc-700">
                  {content.hintModels}
                </p>
              </div>

              {modelCount > 0 && (
                <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between max-w-5xl mx-auto">
                  <div className="relative">
                    <div className="scrollbar-none -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 pr-10">
                      <button
                        onClick={() => setSelectedYear("all")}
                        className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all active:scale-95 ${
                          effectiveYear === "all"
                            ? "bg-zinc-900 text-white shadow-md dark:bg-white dark:text-zinc-900"
                            : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {content.all}
                        <span className={`text-xs ${effectiveYear === "all" ? "text-white/60 dark:text-zinc-900/60" : "text-zinc-400"}`}>
                          {searchFiltered.length}
                        </span>
                      </button>

                      {availableYears.map((year) => {
                        const active = effectiveYear === year;
                        return (
                          <button
                            key={year}
                            onClick={() => setSelectedYear(year)}
                            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all active:scale-95 ${
                              active
                                ? "bg-zinc-900 text-white shadow-md dark:bg-white dark:text-zinc-900"
                                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
                            }`}
                          >
                            {year}
                            <span className={`text-xs ${active ? "text-white/60 dark:text-zinc-900/60" : "text-zinc-400"}`}>
                              {yearCounts[year]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pointer-events-none absolute inset-y-0 right-0 flex w-12 items-center justify-end bg-gradient-to-l from-white via-white/80 to-transparent md:hidden dark:from-[#0a0a0a] dark:via-[#0a0a0a]/80">
                      <MoveHorizontal className="h-4 w-4 animate-pulse text-zinc-900" />
                    </div>
                  </div>

                  <p className="hidden md:flex shrink-0 items-center gap-1.5 text-xs font-semibold text-zinc-400">
                    <MoveHorizontal className="h-3.5 w-3.5" />
                    {content.hintYears}
                  </p>
                </div>
              )}

              {modelCount === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mx-auto flex max-w-md flex-col items-center rounded-[2rem] border border-dashed border-zinc-200 px-6 py-20 text-center dark:border-zinc-800"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                    <SearchX className="h-7 w-7 text-zinc-400" />
                  </div>
                  <p className="mt-5 text-lg font-bold text-zinc-900 dark:text-white">
                    {content.noResults}
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-500">
                    {content.noResultsHint}
                  </p>
                  <button
                    onClick={() => { setSearch(""); setSelectedYear("all"); }}
                    className="mt-6 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
                  >
                    {content.clearFilters}
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-14 max-w-5xl mx-auto">
                  {Object.keys(groupedModels).sort((a, b) => Number(b) - Number(a)).map((year) => (
                    <div key={year}>
                      <div className="mb-5 flex items-center gap-3 pl-2">
                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                          {content.launches} {year}
                        </h3>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                          {groupedModels[Number(year)].length}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <AnimatePresence mode="popLayout" initial={false}>
                          {groupedModels[Number(year)].map((model, index) => (
                            <motion.button
                              layout
                              key={model.name}
                              initial={{ opacity: 0, y: 14, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.2) }}
                              onClick={() => setActiveModel(model)}
                              className="group relative flex items-center gap-4 rounded-[1.5rem] border border-zinc-200/60 bg-zinc-50 p-3.5 text-left transition-colors duration-300 active:scale-[0.98] hover:border-zinc-400 hover:bg-white hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.35)] dark:border-zinc-800/60 dark:bg-[#161616] dark:hover:bg-[#1c1c1e]"
                            >
                              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-zinc-100 bg-white p-2 dark:border-zinc-800 dark:bg-black">
                                <Image
                                  src={model.image}
                                  alt={model.name}
                                  width={80}
                                  height={80}
                                  loading="lazy"
                                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <span className="block truncate text-base font-bold text-zinc-900 transition-colors dark:text-white">
                                  {model.name}
                                </span>
                                <span className="mt-1.5 flex items-center gap-2 text-xs font-medium text-zinc-500">
                                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-semibold dark:bg-zinc-800">
                                    {model.year}
                                  </span>
                                  <span className="inline-flex items-center gap-0.5 transition-colors group-hover:text-zinc-900 dark:group-hover:text-white">
                                    {content.diagnosis}
                                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                                  </span>
                                </span>
                              </div>

                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white shadow-sm transition-transform duration-300 group-hover:translate-x-1">
                                <ArrowRight className="h-4 w-4" />
                              </span>
                            </motion.button>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* --- MODAL DE COTIZACIÓN UNIFICADO --- */}
        <RepairModal
          activeModel={
            activeModel && selectedBrand
              ? { ...activeModel, brand: selectedBrand }
              : null
          }
          selectedBrand={selectedBrand}
          onClose={() => setActiveModel(null)}
        />

      </div>
    </section>
  );
}