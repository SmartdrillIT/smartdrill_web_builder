'use client';

import Image from "next/image";
import Link from "next/link";
import { Clock, Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const serviceLinks = [
  //{ label: "Pantallas", href: "/servicios", badge: "PRO" },
  { label: "Microsoldadura", href: "/servicios" },
  { label: "Reballing", href: "/servicios" },
  { label: "Baterías", href: "/servicios" },
  { label: "Software", href: "/servicios"},
];

const companyLinks = [
  { label: "Marcas", href: "/marcas" },
  { label: "Garantía", href: "/servicios" },
  { label: "Preguntas frecuentes", href: "/contacto" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();
  const content = t("footer");
  const nav = t("footerNav");

  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-white font-sans antialiased">
      <div className="mx-auto max-w-[1400px] px-6 pt-20 md:px-12 md:pt-28 lg:px-20">
        <div className="grid grid-cols-2 gap-10 pb-12 text-left lg:grid-cols-4 lg:gap-16">
          <div className="col-span-2 flex flex-col items-start gap-5 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo-smartdrill.webp"
                alt="SmartDrill"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-zinc-900">
                Smart<span className="text-zinc-500">Drill</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-zinc-600 md:text-[15px]">
              {content.about}
            </p>

            <div className="flex items-center gap-3">
              {[
                { icon: <Instagram size={22} />, href: "#", label: "Instagram" },
                { icon: <Facebook size={22} />, href: "#", label: "Facebook" },
                { icon: <MessageCircle size={22} />, href: "https://wa.me/5930987980898", label: "WhatsApp" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors duration-300 hover:border-zinc-900 hover:text-zinc-900"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-base font-medium text-zinc-900 md:text-lg">{nav.servicios}</h3>
            <ul className="space-y-3.5 text-sm font-normal text-zinc-600 md:text-[15px]">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-flex items-center gap-2 transition-colors hover:text-zinc-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-medium text-zinc-900 md:text-lg">Empresa</h3>
            <ul className="space-y-3.5 text-sm font-normal text-zinc-600 md:text-[15px]">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-zinc-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-medium text-zinc-900 md:text-lg">{content.contactTitle}</h3>
            <ul className="space-y-3.5 text-sm font-normal text-zinc-600 md:text-[15px]">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-zinc-400" />
                <span>S15-190 Pedro Vicente Maldonado, Quito</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={18} className="mt-0.5 shrink-0 text-zinc-400" />
                <span>Lun–Vie 09:00–18:00 · Sáb 10:00–14:00</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={18} className="mt-0.5 shrink-0 text-zinc-400" />
                <a href="https://wa.me/5930987980898" className="transition-colors hover:text-zinc-900">
                  +593 098 798 0898
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={18} className="mt-0.5 shrink-0 text-zinc-400" />
                <a href="https://wa.me/5930987991506" className="transition-colors hover:text-zinc-900">
                  +593 098 799 1506
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/15 pt-6 text-xs text-zinc-600 sm:flex-row md:mt-24 md:text-[13px]">
          <p suppressHydrationWarning>
            {content.copyright.replace("{year}", String(currentYear))}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacidad" className="transition-colors hover:text-zinc-900">{content.links.privacy}</Link>
            <Link href="/privacidad" className="transition-colors hover:text-zinc-900">{content.links.terms}</Link>
            <span className="flex items-center gap-1.5">
              <span className="text-zinc-500">Powered by</span>
              <span className="font-semibold tracking-wider text-zinc-900">EQUAFORCE</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-6xl overflow-hidden px-6 pb-4 md:mt-14 md:pb-6">
        <div className="relative w-full">
          <Image
            src="/images/footer/firma.png"
            alt="smartdrill"
            width={1723}
            height={493}
            draggable={false}
            className="h-auto w-full select-none brightness-0"
          />
          <Image
            src="/images/footer/mano.webp"
            alt=""
            aria-hidden="true"
            width={625}
            height={1000}
            draggable={false}
            className="pointer-events-none absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 translate-y-[20%] select-none md:bottom-auto md:top-[18%] md:h-[calc(82%+86px)] md:translate-y-0"
          />
        </div>
      </div>
    </footer>
  );
}
