const TOP_BRANDS = [
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg" },
  { name: "Xiaomi", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg" },
  { name: "Huawei", logo: "/marcas/Huawei.jpg" },
  { name: "Motorola", logo: "/marcas/MOTOROLA.png" },
];

export default function BrandPills() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
      <span className="text-zinc-500 font-tech text-xs uppercase tracking-widest mr-2">O selecciona por marca:</span>
      {TOP_BRANDS.map((brand) => (
        <button key={brand.name} onClick={() => window.location.href = `/marcas?brand=${brand.name}`} className="flex items-center gap-2 px-4 py-2 bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-full hover:border-purple-500 transition-all group shadow-sm">
          <img src={brand.logo} alt={brand.name} className="h-4 w-auto grayscale group-hover:grayscale-0 dark:invert" />
          <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white">{brand.name}</span>
        </button>
      ))}
    </div>
  );
}