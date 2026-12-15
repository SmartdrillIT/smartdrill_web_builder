"use client";

import { useLighthouse } from "@/hooks/useLighthouse";

export default function LighthouseAudit() {
  const { audit, loading, error, runAudit } = useLighthouse();

  return (
    <section className="p-6 border rounded-xl bg-zinc-50">
      <h2 className="text-lg font-semibold mb-4">Auditoría Lighthouse</h2>

      <div className="flex gap-2 mb-4">
        <input
          id="url"
          type="url"
          placeholder="https://tu-dominio.com"
          className="flex-1 border rounded px-3 py-2 text-sm"
          defaultValue="https://localhost:3000"
        />
        <button
          onClick={() => runAudit((document.getElementById("url") as HTMLInputElement | null)?.value || "", "mobile")}
          disabled={loading}
          className="px-4 py-2 bg-zinc-900 text-white rounded text-sm disabled:opacity-50"
        >
          Auditar
        </button>
      </div>

      {loading && <p className="text-sm text-zinc-500">Ejecutando auditoría...</p>}

      {error && <p className="text-sm text-red-600">{error}</p>}

      {audit && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[audit.url, audit.strategy].map((label, i) => (
            <div key={i} className="text-sm text-zinc-500">{label}</div>
          ))}
          {Object.entries(audit.categories).map(([cat, score]) => (
            <div key={cat} className="flex items-center gap-2">
              <span className="text-xs">{cat}</span>
              <span className="font-mono font-bold">{score}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
