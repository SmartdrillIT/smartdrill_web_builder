'use client';

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronRight, X } from "lucide-react";

// Tu lista completa de modelos
const MODELS: Record<string, Array<{ name: string; year: number }>> = {
  Apple: [
    { name: "iPhone", year: 2007 }, { name: "iPhone 3G", year: 2008 }, { name: "iPhone 3GS", year: 2009 },
    { name: "iPhone 4", year: 2010 }, { name: "iPhone 4s", year: 2011 }, { name: "iPhone 5", year: 2012 },
    { name: "iPhone 5s", year: 2013 }, { name: "iPhone 5c", year: 2013 }, { name: "iPhone 6", year: 2014 },
    { name: "iPhone 6 Plus", year: 2014 }, { name: "iPhone 6s", year: 2015 }, { name: "iPhone 6s Plus", year: 2015 },
    { name: "iPhone SE (1st gen)", year: 2016 }, { name: "iPhone 7", year: 2016 }, { name: "iPhone 7 Plus", year: 2016 },
    { name: "iPhone 8", year: 2017 }, { name: "iPhone 8 Plus", year: 2017 }, { name: "iPhone X", year: 2017 },
    { name: "iPhone XS", year: 2018 }, { name: "iPhone XS Max", year: 2018 }, { name: "iPhone XR", year: 2018 },
    { name: "iPhone 11", year: 2019 }, { name: "iPhone 11 Pro", year: 2019 }, { name: "iPhone 11 Pro Max", year: 2019 },
    { name: "iPhone SE (2nd gen)", year: 2020 }, { name: "iPhone 12", year: 2020 }, { name: "iPhone 12 mini", year: 2020 },
    { name: "iPhone 12 Pro", year: 2020 }, { name: "iPhone 12 Pro Max", year: 2020 }, { name: "iPhone 13", year: 2021 },
    { name: "iPhone 13 mini", year: 2021 }, { name: "iPhone 13 Pro", year: 2021 }, { name: "iPhone 13 Pro Max", year: 2021 },
    { name: "iPhone SE (3rd gen)", year: 2022 }, { name: "iPhone 14", year: 2022 }, { name: "iPhone 14 Plus", year: 2022 },
    { name: "iPhone 14 Pro", year: 2022 }, { name: "iPhone 14 Pro Max", year: 2022 }, { name: "iPhone 15", year: 2023 },
    { name: "iPhone 15 Plus", year: 2023 }, { name: "iPhone 15 Pro", year: 2023 }, { name: "iPhone 15 Pro Max", year: 2023 },
    { name: "iPhone 16", year: 2024 }, { name: "iPhone 16 Plus", year: 2024 }, { name: "iPhone 16 Pro", year: 2024 },
    { name: "iPhone 16 Pro Max", year: 2024 }, { name: "iPhone 16e", year: 2025 }, { name: "iPhone 17", year: 2025 },
    { name: "iPhone 17 Pro", year: 2025 }, { name: "iPhone 17 Pro Max", year: 2025 }, { name: "iPhone 17 Air", year: 2025 },
  ],
  Samsung: [
    { name: "Galaxy S", year: 2010 }, { name: "Galaxy S II", year: 2011 }, { name: "Galaxy S III", year: 2012 },
    { name: "Galaxy S4", year: 2013 }, { name: "Galaxy S5", year: 2014 }, { name: "Galaxy S6", year: 2015 },
    { name: "Galaxy S6 Edge", year: 2015 }, { name: "Galaxy S6 Edge+", year: 2015 }, { name: "Galaxy S7", year: 2016 },
    { name: "Galaxy S7 Edge", year: 2016 }, { name: "Galaxy S8", year: 2017 }, { name: "Galaxy S8+", year: 2017 },
    { name: "Galaxy S9", year: 2018 }, { name: "Galaxy S9+", year: 2018 }, { name: "Galaxy S10e", year: 2019 },
    { name: "Galaxy S10", year: 2019 }, { name: "Galaxy S10+", year: 2019 }, { name: "Galaxy S20", year: 2020 },
    { name: "Galaxy S20+", year: 2020 }, { name: "Galaxy S20 Ultra", year: 2020 }, { name: "Galaxy S20 FE", year: 2020 },
    { name: "Galaxy S21", year: 2021 }, { name: "Galaxy S21+", year: 2021 }, { name: "Galaxy S21 Ultra", year: 2021 },
    { name: "Galaxy S22", year: 2022 }, { name: "Galaxy S22+", year: 2022 }, { name: "Galaxy S22 Ultra", year: 2022 },
    { name: "Galaxy S21 FE", year: 2022 }, { name: "Galaxy S23", year: 2023 }, { name: "Galaxy S23+", year: 2023 },
    { name: "Galaxy S23 Ultra", year: 2023 }, { name: "Galaxy S23 FE", year: 2023 }, { name: "Galaxy S24", year: 2024 },
    { name: "Galaxy S24+", year: 2024 }, { name: "Galaxy S24 Ultra", year: 2024 }, { name: "Galaxy S24 FE", year: 2024 },
    { name: "Galaxy S25", year: 2025 }, { name: "Galaxy S25+", year: 2025 }, { name: "Galaxy S25 Ultra", year: 2025 },
    { name: "Galaxy Note", year: 2011 }, { name: "Galaxy Note II", year: 2012 }, { name: "Galaxy Note 3", year: 2013 },
    { name: "Galaxy Note 4", year: 2014 }, { name: "Galaxy Note Edge", year: 2014 }, { name: "Galaxy Note 5", year: 2015 },
    { name: "Galaxy Note 7", year: 2016 }, { name: "Galaxy Note 8", year: 2017 }, { name: "Galaxy Note 9", year: 2018 },
    { name: "Galaxy Note 10", year: 2019 }, { name: "Galaxy Note 10+", year: 2019 }, { name: "Galaxy Note 20", year: 2020 },
    { name: "Galaxy Note 20 Ultra", year: 2020 }, { name: "Galaxy Fold", year: 2019 }, { name: "Galaxy Z Flip", year: 2020 },
    { name: "Galaxy Z Fold2", year: 2020 }, { name: "Galaxy Z Flip3", year: 2021 }, { name: "Galaxy Z Fold3", year: 2021 },
    { name: "Galaxy Z Flip4", year: 2022 }, { name: "Galaxy Z Fold4", year: 2022 }, { name: "Galaxy Z Flip5", year: 2023 },
    { name: "Galaxy Z Fold5", year: 2023 }, { name: "Galaxy Z Flip6", year: 2024 }, { name: "Galaxy Z Fold6", year: 2024 },
    { name: "Galaxy Z Flip7", year: 2025 }, { name: "Galaxy Z Fold7", year: 2025 }, { name: "Galaxy Z Flip7 FE", year: 2025 },
    { name: "Galaxy A10", year: 2019 }, { name: "Galaxy A20", year: 2019 }, { name: "Galaxy A30", year: 2019 },
    { name: "Galaxy A50", year: 2019 }, { name: "Galaxy A70", year: 2019 }, { name: "Galaxy A80", year: 2019 },
    { name: "Galaxy A51", year: 2020 }, { name: "Galaxy A71", year: 2020 }, { name: "Galaxy A52", year: 2021 },
    { name: "Galaxy A72", year: 2021 }, { name: "Galaxy A53", year: 2022 }, { name: "Galaxy A54", year: 2023 },
    { name: "Galaxy A55", year: 2024 }, { name: "Galaxy A56", year: 2025 },
  ],
  Huawei: [
    { name: "Huawei P8", year: 2015 }, { name: "Huawei P9", year: 2016 }, { name: "Huawei P10", year: 2017 },
    { name: "Huawei P20 Pro", year: 2018 }, { name: "Huawei P30 Pro", year: 2019 }, { name: "Huawei P40 Pro", year: 2020 },
    { name: "Huawei P50 Pro", year: 2021 }, { name: "Huawei P60 Pro", year: 2023 }, { name: "Huawei Pura 70", year: 2024 },
    { name: "Mate 10", year: 2017 }, { name: "Mate 20 Pro", year: 2018 }, { name: "Mate 30 Pro", year: 2019 },
    { name: "Mate 40 Pro", year: 2020 }, { name: "Mate 50 Pro", year: 2022 }, { name: "Mate 60 Pro", year: 2023 },
    { name: "Mate 70 Pro", year: 2024 }, { name: "Nova 5T", year: 2019 }, { name: "Nova 9", year: 2021 },
    { name: "Mate XT Ultimate", year: 2024 },
  ],
  Xiaomi: [
    { name: "Xiaomi Mi 9", year: 2019 }, { name: "Xiaomi Mi 10", year: 2020 }, { name: "Xiaomi 11T", year: 2021 },
    { name: "Xiaomi 12 Pro", year: 2022 }, { name: "Xiaomi 13 Ultra", year: 2023 }, { name: "Xiaomi 14 Ultra", year: 2024 },
    { name: "Redmi Note 7", year: 2019 }, { name: "Redmi Note 8 Pro", year: 2019 }, { name: "Redmi Note 9S", year: 2020 },
    { name: "Redmi Note 10 Pro", year: 2021 }, { name: "Redmi Note 11", year: 2022 }, { name: "Redmi Note 12 Pro", year: 2023 },
    { name: "Redmi Note 13 Pro+", year: 2024 }, { name: "POCO F3", year: 2021 }, { name: "POCO X3 Pro", year: 2021 },
    { name: "POCO F5", year: 2023 }, { name: "POCO X6 Pro", year: 2024 }, { name: "MIX Fold 4", year: 2024 },
  ],
  Tecno: [
    { name: "Spark 10 Pro", year: 2023 }, { name: "Spark 20 Pro+", year: 2024 }, { name: "Spark Go 2024", year: 2024 },
    { name: "Spark 30 Pro", year: 2025 }, { name: "Spark 40 Pro", year: 2026 },
  ],
  Infinix: [
    { name: "Note 30 Pro", year: 2023 }, { name: "Note 40 Pro+", year: 2024 }, { name: "Zero 30 5G", year: 2023 },
    { name: "Zero 40 5G", year: 2024 }, { name: "Hot 40 Pro", year: 2024 }, { name: "GT 20 Pro", year: 2025 },
  ],
};

export default function Marcas() {
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const brands = [
    { name: "Apple",   color: "ring-zinc-500",   hover: "hover:border-zinc-400 hover:shadow-zinc-500/20",   tint: "group-hover:bg-zinc-900/5 dark:group-hover:bg-white/10", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg", logoClass: "dark:invert" },
    { name: "Samsung", color: "ring-blue-500",   hover: "hover:border-blue-500 hover:shadow-blue-500/20",   tint: "group-hover:bg-blue-500/10",   logo: "/Marcas/Samsung.jpg", logoClass: "" },
    { name: "Huawei",  color: "ring-red-500",    hover: "hover:border-red-500 hover:shadow-red-500/20",     tint: "group-hover:bg-red-500/10",    logo: "/Marcas/Huawei.jpg", logoClass: "" },
    { name: "Xiaomi",  color: "ring-orange-500", hover: "hover:border-orange-500 hover:shadow-orange-500/20", tint: "group-hover:bg-orange-500/10", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg", logoClass: "" },
    { name: "Tecno",   color: "ring-blue-400",   hover: "hover:border-blue-400 hover:shadow-blue-400/20",   tint: "group-hover:bg-blue-400/10",   logo: "/Marcas/Tecno%20Spark.jpg", logoClass: "" },
    { name: "Infinix", color: "ring-green-500",  hover: "hover:border-green-500 hover:shadow-green-500/20", tint: "group-hover:bg-green-500/10",  logo: "/Marcas/Infinix.jpg", logoClass: "" },
  ];

  const grouped = useMemo(() => {
    if (!selected || !MODELS[selected]) return {};
    const filtered = MODELS[selected].filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
    const sorted = [...filtered].sort((a, b) => b.year - a.year);
    return sorted.reduce<Record<number, string[]>>((acc, m) => {
      acc[m.year] ||= [];
      acc[m.year].push(m.name);
      return acc;
    }, {});
  }, [selected, search]);

  return (
    <main className="min-h-screen bg-zinc-50 py-24 dark:bg-zinc-950 font-sans">
      <section className="mx-auto max-w-6xl px-6">
        <header className="mb-12 md:flex md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
              Marcas que <span className="text-blue-600">reparamos</span>
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              Expertos en los principales fabricantes. Selecciona tu marca para encontrar tu modelo y solicitar presupuesto.
            </p>
          </div>
          <Link href="/contacto" className="mt-6 inline-flex items-center text-sm font-bold text-blue-600 hover:underline md:mt-0">
            Consulta personalizada &rarr;
          </Link>
        </header>

        {/* Grid de Marcas */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {brands.map((brand) => (
            <button
              key={brand.name}
              onClick={() => { setSelected(selected === brand.name ? null : brand.name); setSearch(""); }}
              className={`group relative flex aspect-square flex-col items-center justify-center rounded-3xl border bg-white p-4 transition-all duration-300 dark:bg-zinc-900/50 ${brand.hover} ${
                selected === brand.name ? `border-transparent ring-2 ${brand.color} shadow-xl -translate-y-1` : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className={`absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${brand.tint}`} />
              <img src={brand.logo} alt={brand.name} className={`h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-110 ${brand.logoClass}`} />
              <span className="mt-3 text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white">
                {brand.name}
              </span>
            </button>
          ))}
        </div>

        {/* Detalle de Modelos */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="mt-12 overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900/90 dark:backdrop-blur-xl"
            >
              <div className="border-b border-zinc-100 p-8 dark:border-zinc-800 sm:flex sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-black text-zinc-900 dark:text-white">Modelos {selected}</h2>
                  <p className="text-sm text-zinc-500">Resultados para tu búsqueda</p>
                </div>
                <div className="relative mt-4 sm:mt-0 sm:w-72">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="text" placeholder="¿Qué modelo buscas?" value={search} onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3 pl-12 pr-4 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="max-h-[500px] overflow-y-auto p-8">
                {Object.keys(grouped).length > 0 ? (
                  <div className="space-y-12">
                    {Object.keys(grouped).sort((a, b) => Number(b) - Number(a)).map((year) => (
                      <div key={year}>
                        <div className="mb-6 flex items-center gap-4">
                          <span className="text-lg font-black text-blue-600">{year}</span>
                          <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-800"></div>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {grouped[Number(year)].map((model) => (
                            <Link
                              key={model}
                              href={`/contacto?model=${encodeURIComponent(model)}`}
                              className="group flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50/50 p-4 transition-all hover:border-blue-200 hover:bg-white dark:border-zinc-800 dark:bg-zinc-800/40 dark:hover:border-blue-900 dark:hover:bg-zinc-800"
                            >
                              <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 dark:group-hover:text-white">{model}</span>
                              <ChevronRight className="h-4 w-4 text-zinc-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-500" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-20 text-center">
                    <X className="mx-auto h-12 w-12 text-zinc-200 mb-4" />
                    <p className="text-zinc-500 font-medium">No encontramos el modelo &quot;{search}&quot; en {selected}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
