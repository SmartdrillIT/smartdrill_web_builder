"use client";

import {
  Smartphone,
  Laptop,
  PlugZap,
  Mail,
  FileSearch,
  ShieldCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export default function ServicesGrid() {
  const { t } = useLanguage();
  const content = t("servicesGrid");
  const icons = [Smartphone, Laptop, PlugZap, Mail, FileSearch, ShieldCheck];

  const SERVICES: ServiceItem[] = content.items.map(
    (item: { title: string; desc: string }, index: number) => ({
      ...item,
      icon: icons[index] ?? ShieldCheck,
    })
  );

  return (
    <section
      data-curtain
      aria-labelledby="services-title"
      className="sticky top-0 z-20 flex min-h-screen w-full flex-col justify-center overflow-x-clip bg-[#F5F7FA] pt-[104px] pb-[116px] text-zinc-900 md:pt-[108px] md:pb-[112px]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-11">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-600/15 bg-blue-600/10 px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-blue-700"
          >
            {content.badge}
          </motion.span>

          <motion.h2
            id="services-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-[clamp(2.4rem,6vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.045em] text-zinc-900"
          >
            {content.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-3 max-w-2xl text-[1.02rem] leading-relaxed text-zinc-600 md:text-[1.12rem]"
          >
            {content.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.06 * i }}
                className="group flex h-full flex-col rounded-[26px] border border-zinc-200/80 bg-white p-6 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_28px_60px_-28px_rgba(15,23,42,0.32)] md:p-7"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F5F7FA] text-blue-600 ring-1 ring-inset ring-zinc-900/5 transition-transform duration-300 group-hover:scale-105">
                  <Icon size="1.4rem" strokeWidth={1.7} />
                </div>

                <h3 className="mt-4 text-[1.25rem] font-bold leading-tight tracking-[-0.02em] text-zinc-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-zinc-600">
                  {s.desc}
                </p>

                <Link
                  href="/servicios"
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.85rem] font-semibold text-zinc-900 transition-colors group-hover:text-blue-700"
                >
                  {content.more}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
