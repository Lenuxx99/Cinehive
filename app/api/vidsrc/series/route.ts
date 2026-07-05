import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 🟢 1. vidsrc fetchen (mit Cache!)
    const vidsrcRes = await fetch(
      "https://vidsrc-embed.ru/tvshows/latest/page-1.json",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "application/json",
        },
        next: { revalidate: 43200 }, 
      }
    );

    if (!vidsrcRes.ok) {
      return NextResponse.json({ error: "vidsrc failed" }, { status: 502 });
    }

    const vidsrcData = await vidsrcRes.json();

    const valid = vidsrcData.result?.filter((e: any) => e.tmdb_id !== null) || [];

    const limited = valid.slice(0, 30);

    const results = await Promise.allSettled(
      limited.map(async (v: any) => {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/serie/${v.tmdb_id}`,
          {
            next: { revalidate: 43200 }, 
          }
        );

        if (!res.ok) return null;

        const data = await res.json();
        return {
          ...data,
          vidsrc_id: v.id,
        };
      })
    );

    // 🟣 4. erfolgreiche Ergebnisse extrahieren
    const series = results
      .filter(
        (r): r is PromiseFulfilledResult<any> =>
          r.status === "fulfilled" && r.value !== null
      )
      .map((r) => r.value);

    return NextResponse.json({ result: series });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ result: [] }, { status: 500 });
  }
}