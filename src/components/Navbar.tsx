import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-6 w-6 rounded-md bg-black dark:bg-white" />
          <span className="text-sm font-semibold tracking-wide">Servicio Técnico</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/servicios" className="opacity-80 hover:opacity-100 transition-opacity">
            Servicios
          </Link>
          <Link href="/marcas" className="opacity-80 hover:opacity-100 transition-opacity">
            Marcas
          </Link>
          <Link href="/contacto" className="opacity-80 hover:opacity-100 transition-opacity">
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}
