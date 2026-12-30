"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import OpenStatusBadge from "@/components/layout/OpenStatusBadge";

export default function LocationSection() {
  const { t, language } = useLanguage();
  const content = t("location");
  const intro = t("locationIntro");

  return (
    <section
      data-curtain
      aria-labelledby="location-title"
      className="sticky top-0 z-40 flex min-h-screen w-full flex-col justify-center overflow-x-clip bg-[#F5F7FA] pt-[104px] pb-[116px] text-zinc-900 md:pt-[108px] md:pb-[112px]"
    >
      {/* Fondo decorativo muy sutil (la sección conserva su fondo sólido opaco) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[42%] w-[42%] rounded-full bg-blue-500/5 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
        <header className="mx-auto mb-9 max-w-4xl text-center md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-600/15 bg-blue-600/10 px-3.5 py-1.5 text-blue-700"
          >
            <MapPin size="1rem" />
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.22em]">
              {content.title}
            </span>
          </motion.div>

          <motion.h2
            id="location-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-[clamp(2.2rem,5.4vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.045em] text-zinc-900"
          >
            {intro.a}{" "}
            <br className="hidden lg:block" />
            {intro.b}
          </motion.h2>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
          {/* Tarjeta blanca de información */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-[2.25rem] border border-zinc-200/80 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)] md:rounded-[2.5rem] md:p-10"
          >
            <div className="space-y-8 md:space-y-10">
              {/* Dirección */}
              <div>
                <h3 className="mb-3 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-zinc-400">
                  {content.baseTitle}
                </h3>
                <p className="text-[1.55rem] font-bold leading-snug tracking-tight text-zinc-900 md:text-[1.9rem]">
                  <span className="text-blue-600">{content.addressCode}</span>{" "}
                  {content.addressStreet}
                  <br />
                  <span className="text-zinc-400">{content.addressCity}</span>
                </p>
              </div>

              {/* Horarios */}
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Clock size="1rem" className="text-blue-600" />
                    <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.24em] text-zinc-400">
                      {content.scheduleTitle}
                    </h3>
                  </div>
                  <OpenStatusBadge />
                </div>

                <div className="max-w-md space-y-3">
                  {[
                    { day: content.days.week, time: "09:00 - 18:00" },
                    { day: content.days.saturday, time: "10:00 - 14:00" },
                    {
                      day: content.days.sunday,
                      time: content.status.closed,
                      closed: true,
                    },
                  ].map((row) => (
                    <div key={row.day} className="flex items-center justify-between gap-4">
                      <span className="font-medium text-zinc-600">{row.day}</span>
                      <span
                        className={`text-right font-bold tracking-tight ${
                          row.closed ? "italic text-zinc-400" : "text-zinc-900"
                        }`}
                      >
                        {row.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 md:pt-10">
              <a
                href="https://www.google.com/maps/search/?api=1&query=-0.268841,-78.527817"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-zinc-900 px-8 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55)] transition-all duration-300 hover:scale-[1.02] hover:bg-black active:scale-95"
              >
                {content.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Mapa embebido de Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="group relative h-[20rem] w-full overflow-hidden rounded-[2.25rem] border border-zinc-200/80 bg-white shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)] sm:h-[24rem] lg:h-auto lg:min-h-[26rem]"
          >
            <iframe
              src={`https://maps.google.com/maps?q=-0.268841,-78.527817&hl=${language}&z=17&output=embed`}
              title={content.mapTitle}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[0.35] transition-all duration-700 group-hover:grayscale-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/5"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
