export default function Contacto() {
  return (
    <main className="font-sans">
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <h1 className="text-4xl font-semibold tracking-tight">Contacto</h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Escríbenos para cotizaciones y consultas. Te respondemos a la brevedad.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-white/60 p-6 dark:border-white/10 dark:bg-black/40">
            <h3 className="text-lg font-medium">Teléfono</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">+54 11 5555-5555</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/60 p-6 dark:border-white/10 dark:bg-black/40">
            <h3 className="text-lg font-medium">Email</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">servicio@tuempresa.com</p>
          </div>
        </div>
      </section>
    </main>
  );
}
