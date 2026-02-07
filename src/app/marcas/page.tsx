export default function Marcas() {
  const brands = ["Apple", "Samsung", "Huawei", "Xiaomi", "Tecno", "Infinix"];
  return (
    <main className="font-sans">
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <h1 className="text-4xl font-semibold tracking-tight">Marcas</h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Trabajamos con todas las marcas principales. Cambios de pantalla, pin de carga, batería y más.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {brands.map((b) => (
            <div
              key={b}
              className="flex items-center justify-center rounded-2xl border border-black/10 bg-white/60 p-6 dark:border-white/10 dark:bg-black/40"
            >
              <span className="text-lg font-semibold">{b}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
