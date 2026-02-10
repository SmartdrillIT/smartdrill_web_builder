export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-zinc-600 dark:text-zinc-400">
        {/* Cambiamos items-center y justify-center para alineación total */}
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <p>© {new Date().getFullYear()} Servicio Técnico.</p>
          
          {/* <p className="opacity-80">
            Reparación de celulares, computadoras, cambio de pin de carga y más.
          </p> */}
        </div>
      </div>
    </footer>
  );
}