"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface Pill {
  title: string;
  desc: string;
}

function PillAccordion({ items }: { items: Pill[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="mt-6 space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.title}
            className={`overflow-hidden rounded-[1.75rem] transition-colors ${
              isOpen ? "bg-zinc-100" : "bg-zinc-100/60 hover:bg-zinc-100"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-6 py-4 text-left"
            >
              <span
                aria-hidden="true"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-transform duration-300 ${
                  isOpen ? "rotate-45 border-zinc-900 bg-zinc-900 text-white" : "border-zinc-400 text-zinc-700"
                }`}
              >
                +
              </span>
              <span className="text-lg font-bold text-zinc-900">{item.title}</span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 pl-[4.5rem] text-[0.95rem] leading-relaxed text-zinc-600">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function RepairHands() {
  const { t } = useLanguage();
  const content = t("hands");
  const repair = t("handsRepair");
  const trust = t("handsTrust");

  return (
    <section
      data-curtain
      aria-labelledby="hands-title"
      className="sticky top-0 z-30 flex min-h-screen w-full max-w-full flex-col justify-center overflow-x-clip bg-white pb-[128px] text-zinc-900"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex justify-center">
          <img
            src="/manos-reparacion.webp"
            alt={content.alt}
            width={960}
            height={616}
            loading="lazy"
            decoding="async"
            className="h-[20rem] w-full max-w-[32rem] rounded-[2rem] object-contain md:h-[24rem]"
          />
        </div>
        <div className="text-center md:text-left">
          <h2
            id="hands-title"
            className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl"
          >
            {content.title}
          </h2>
          <p className="mt-4 text-lg text-zinc-500">{content.desc}</p>
          <PillAccordion items={content.pillars} />
          <Link
            href="/contacto"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-zinc-900 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-zinc-700"
          >
            {content.cta}
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 pb-16 md:grid-cols-2 md:pb-24">
        <div className="text-center md:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            {repair.title}
          </h2>
          <p className="mt-4 text-lg text-zinc-500">{repair.desc}</p>
          <PillAccordion items={repair.items} />
        </div>
        <div className="flex justify-center">
          <img
            src="/iphones-taller.webp"
            alt={repair.alt}
            width={480}
            height={270}
            loading="lazy"
            decoding="async"
            className="h-[20rem] w-full max-w-[32rem] rounded-[2rem] object-contain md:h-[24rem]"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-6 pb-0 md:grid-cols-2">
        <div className="text-center md:text-left md:pb-24">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            {trust.title}
          </h2>
          <p className="mt-4 text-lg text-zinc-500">{trust.desc}</p>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4 text-center md:mx-0 md:text-left">
            {trust.stats.map((s: { value: string; label: string }) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-zinc-900">{s.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-zinc-600">{s.label}</p>
              </div>
            ))}
          </div>
          <Link
            href="/contacto"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-zinc-900 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-zinc-700"
          >
            {trust.cta}
          </Link>
        </div>
        <div className="flex justify-center self-end">
          <img
            src="/manos-garantia.webp"
            alt={trust.alt}
            width={480}
            height={335}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full max-w-[32rem] rounded-t-[2rem]"
          />
        </div>
      </div>
    </section>
  );
}
