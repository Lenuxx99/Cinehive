"use client"

import { useEffect, useState } from "react";
import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react";
import { useAuthContext } from "@/app/providers";
import useRecentlyViewed from "@/hooks/AddRecently";
const imgUrl = (path?: string, size: "w342" | "w500" | "w780" | "original" = "w342") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : "/placeholder.png";

type Item = {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string;
  backdrop_path?: string;
  media_type: "movie" | "tv";
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
};

type StoredItems = {
  data: Item[];
  timestamp: number;
};

export default function SearchList({ userInput }: { userInput: string }) {
  const [results, setResults] = useState<any[]>([]);
  const [loadingh, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [allGenres, setAllGenres] = useState<any[]>([]);
  const { user, loading, refreshUser } = useAuthContext();
  const addRecentlyViewed = useRecentlyViewed(user);
  const [totalPages, setTotalPages] = useState(0)
  const [loadedImages, setLoadedImages] = useState<number[]>([]);
  // fetch search
  useEffect(() => {
    const fetchSearch = async () => {
      try {
        setLoading(true);

        const [searchRes, genreRes] = await Promise.all([
          fetch(`/api/search?userinput=${userInput}&page=${page}`),
          fetch(`/api/fetchgenre?type=series`),
        ]);

        if (!searchRes.ok) throw new Error("Failed to fetch search results");
        if (!genreRes.ok) throw new Error("Failed to fetch genres");

        const [searchData, genres] = await Promise.all([
          searchRes.json(),
          genreRes.json(),
        ]);
        setTotalPages(searchData.totalPages)
        setResults(searchData.results || []);
        setAllGenres(genres);
      } catch (error) {
        console.error("error:", error);
        setResults([]);
        setAllGenres([]);
      } finally {
        setLoading(false);
      }
    };

    if (userInput.trim()) {
      fetchSearch();
    }
  }, [userInput, page]);

  useEffect(() => {
    setPage(1);
  }, [userInput]);

  const handleAdd = async (item: Item) => {
    addRecentlyViewed(item)
  };

  useEffect(() => {
    setResults([]);
  }, [userInput]);
  return (
    <div className="p-6">
      <h2 className="section-heading">Search : {userInput}</h2>
      {/* <h2
        className="section-heading"
        dangerouslySetInnerHTML={{ __html: userInput }}
      /> */}
      {loadingh ? (
        <div className="gallery-grid">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-700 rounded-xl h-[280px] w-full"></div>
          ))}
        </div>
      ) : (
        <div className="gallery-grid">
          {results.map((it: any) => {
            const href =
              it.media_type === "movie"
                ? `/movie/${it.id}#discover`
                : it.media_type === "tv"
                  ? `/serie/${it.id}-1-1#discover`
                  : "#";

            const title = it.title || it.name || "Untitled";
            const src = imgUrl(it.poster_path, "w342");
            const year = it.release_date || it.first_air_date;

            return (
              <Link
                href={href}
                key={`${it.media_type}-${it.id}`}
                className="gallery-item"
                aria-label={title}
                onClick={() =>
                  handleAdd({
                    title: it.title,
                    name: it.name,
                    media_type: it.media_type,
                    poster_path: it.poster_path,
                    release_date: it.release_date,
                    id: it.id,
                    vote_average: it.vote_average
                  })
                }
              >
                {/* Poster + Overlay */}
                <div className="poster-wrapper">
                  <Image
                    src={src}
                    alt={title}
                    width={300}
                    height={440}
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 200px"
                    className={`poster-img transition-opacity duration-500 ${loadedImages.includes(it.id) ? "opacity-100" : "opacity-0"
                      }`}
                    placeholder="blur"
                    blurDataURL="/placeholder.png"
                    onLoad={() =>
                      setLoadedImages((prev) => [...prev, it.id])
                    }
                  />
                  <div className="overlay">
                    <div className="play-icon">▶</div>
                    <div className="info">
                      <p className="meta">
                        {it.genre_ids &&
                          allGenres
                            .filter((g) => it.genre_ids.includes(g.id))
                            .map((g) => (
                              <span key={g.id} className="genre">
                                {g.name}
                              </span>
                            ))}
                      </p>
                      <p className="overview">
                        {(it.overview && it.overview.slice(0, 100)) || "No description..."}
                        ...
                      </p>
                    </div>
                  </div>
                </div>

                {/* Untere Infos */}
                <div className="hidden sm:block mt-2 text-sm">
                  <span className="block text-gray-200 font-medium truncate">
                    {title}
                  </span>
                  <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                    <span>{year ? year.slice(0, 4) : "—"}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-yellow-500 font-medium">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      {it.vote_average ? it.vote_average.toFixed(1) : "—"}
                    </span>
                    <span>•</span>
                    <span className="px-2 py-0.5 rounded-md bg-gray-700 text-gray-200 text-xs">
                      {it.media_type === "movie" ? "Movie" : "TV"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Keine Ergebnisse */}
      {Array.isArray(results) && results.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <h3 className="text-lg font-semibold text-gray-200">No results found</h3>
          <p className="text-sm text-gray-400 mt-1">Try a different Search.</p>
        </div>
      )}

      {/* Pagination */}
      {results.length > 0 && (
        <section className="pages">
          {[page - 1, page, page + 1].map(
            (p) =>
              p > 0 && p <= totalPages && ( // ✅ FIX
                <div
                  key={p}
                  className={`page-item ${page === p ? "active" : ""}`}
                  onClick={() => setPage(p)}
                >
                  {p}
                </div>
              )
          )}
        </section>
      )}
    </div>
  );
}
