import { NextResponse } from "next/server";

const PAGESPEED_API_URL =
  "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

const CATEGORIES =
  "category=performance&category=accessibility&category=best-practices&category=seo";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const apiKey = process.env.LIGHTHOUSE_API_KEY || process.env.PAGESPEED_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Falta LIGHTHOUSE_API_KEY en las variables de entorno." },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  const strategy = searchParams.get("strategy") || "mobile";

  if (!url) {
    return NextResponse.json({ error: "ParÃ¡metro 'url' requerido." }, { status: 400 });
  }

  const apiUrl = `${PAGESPEED_API_URL}?url=${encodeURIComponent(url)}&strategy=${strategy}&${CATEGORIES}&key=${apiKey}`;

  try {
    const res = await fetch(apiUrl, { cache: "no-store" });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: "Error de PageSpeed Insights", detail: text },
        { status: res.status }
      );
    }

    const data = await res.json();

    const audit: {
      url: string;
      strategy: string;
      categories: Record<string, number>;
      lighthouseVersion: string;
      fetchTime: string;
    } = {
      url: data.id || url,
      strategy: data.strategy || strategy,
      categories: {
        performance: Math.round(
          (data?.lighthouseResult?.categories?.performance?.score ?? 0) * 100
        ),
        accessibility: Math.round(
          (data?.lighthouseResult?.categories?.accessibility?.score ?? 0) * 100
        ),
        "best-practices": Math.round(
          (data?.lighthouseResult?.categories?.["best-practices"]?.score ?? 0) * 100
        ),
        seo: Math.round(
          (data?.lighthouseResult?.categories?.seo?.score ?? 0) * 100
        ),
      },
      lighthouseVersion: data.lighthouseResult?.lighthouseVersion ?? "",
      fetchTime: data.lighthouseResult?.fetchTime ?? "",
    };

    return NextResponse.json(audit);
  } catch (err) {
    return NextResponse.json(
      { error: "Error inesperado consultando PageSpeed Insights" },
      { status: 500 }
    );
  }
}
