import { MetadataRoute } from "next";

async function fetchAllPages(url: string, headers: HeadersInit, maxPages = 400) {
  let results: any[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const res = await fetch(`${url}&page=${page}`, { headers });
    if (!res.ok) break;

    const data = await res.json();

    if (data.results) {
      results = results.concat(data.results);
    }

    totalPages = Math.min(data.total_pages || 1, maxPages);

    page++;
  } while (page <= totalPages);

  return results;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://cinehive.watch";

  const headers = {
    accept: "application/json",
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZGZiMTkwZDFiYjk5MGJiZDg1NmY2ZDkzNDA1MDBiMSIsIm5iZiI6MTcyOTM4MTA4OC41MjQsInN1YiI6IjY3MTQ0MmUwZDViNzkyNmU5NDZmZWRmMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mUeiqp0OF-x7xlcNryVnWT5IWWCM_e8NVWLy0bPOnEM`,
  };

  // Filme (max 100 Seiten)
  const movies = await fetchAllPages(
    `https://api.themoviedb.org/3/movie/popular?language=en-US`,
    headers,
    100
  );

  // Serien (max 100 Seiten)
  const series = await fetchAllPages(
    `https://api.themoviedb.org/3/tv/popular?language=en-US`,
    headers,
    100
  );

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    ...movies.map((m: any) => ({
      url: `${baseUrl}/movie/${m.id}`,
      lastModified: new Date(),
    })),
    ...series.map((s: any) => ({
      url: `${baseUrl}/serie/${s.id}-1-1`,
      lastModified: new Date(),
    })),
  ];
}
