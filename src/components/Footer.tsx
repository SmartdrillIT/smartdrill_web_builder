export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-zinc-600 dark:text-zinc-400">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Servicio Técnico. Todos los derechos reservados.</p>
          <p className="opacity-80">
            Reparación de celulares, computadoras, cambio de pin de carga y más.
          </p>
        </div>
      </div>
    </footer>
  );
}
