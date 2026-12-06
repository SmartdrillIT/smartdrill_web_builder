"use client";

import { useCallback, useState } from "react";
import { LighthouseAudit } from "@/types/api";

interface UseLighthouseReturn {
  audit: LighthouseAudit | null;
  loading: boolean;
  error: string | null;
  runAudit: (url: string, strategy?: "mobile" | "desktop") => Promise<void>;
}

export function useLighthouse(): UseLighthouseReturn {
  const [audit, setAudit] = useState<LighthouseAudit | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAudit = useCallback(async (url: string, strategy = "mobile") => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/lighthouse?url=${encodeURIComponent(url)}&strategy=${strategy}`, {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`Error ${res.status} al auditar`);
      }

      const data = await res.json();
      setAudit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }, []);

  return { audit, loading, error, runAudit };
}
