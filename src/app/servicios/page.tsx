import ServicesGrid from "../../components/ServicesGrid";

export default function Servicios() {
  return (
    <main className="font-sans">
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <h1 className="text-4xl font-semibold tracking-tight">Servicios</h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Reparación integral para celulares y computadoras. Atención rápida y garantía.
        </p>
      </section>
      <ServicesGrid />
    </main>
  );
}
