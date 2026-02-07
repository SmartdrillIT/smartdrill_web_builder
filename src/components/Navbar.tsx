import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-6 w-6 rounded-md bg-black dark:bg-white" />
          <span className="text-sm font-semibold tracking-wide text-zinc-900 dark:text-white">Servicio Técnico</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <Link href="/servicios" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Servicios
          </Link>
          <Link href="/marcas" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Marcas
          </Link>
          <Link href="/contacto" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}
