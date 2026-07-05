"use client"
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import "@/styles/list.css";
import { Funnel, Star } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarAlt, faClapperboard, faFire, faGlobe, faSort, faTv } from "@fortawesome/free-solid-svg-icons";
import { useAuthContext } from "@/app/providers";
import useRecentlyViewed from "@/hooks/AddRecently";

const imgUrl = (path?: string, size: "w342" | "w500" | "w780" | "original" = "w342") =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : "/placeholder.png";
type Result = {
    id: number;
    title?: string;
    name?: string;
    poster_path?: string;
    backdrop_path?: string;
    vote_average: number;
    release_date: string;
    first_air_date: string;
    overview: string;
    genre_ids: number[];
    media_type: string;
};
type StoredItems = {
    data: Result[];
    timestamp: number;
};
const productionCountries: { country: string; code: string }[] = [
    { country: "India", code: "IN" },
    { country: "United States", code: "US" },
    { country: "Mexico", code: "MX" },
    { country: "Japan", code: "JP" },
    { country: "Spain", code: "ES" },
    { country: "France", code: "FR" },
    { country: "Italy", code: "IT" },
    { country: "United Kingdom", code: "GB" },
    { country: "Germany", code: "DE" },
    { country: "China", code: "CN" },
    { country: "Brazil", code: "BR" },
    { country: "South Korea", code: "KR" },
    { country: "Turkey", code: "TR" },
    { country: "Argentina", code: "AR" },
    { country: "Canada", code: "CA" },
    { country: "Australia", code: "AU" },
    { country: "Indonesia", code: "ID" },
    { country: "Philippines", code: "PH" },
    { country: "Bangladesh", code: "BD" }
];

export function ListContainer({ sectionId }: { sectionId?: string }) {

    const [page, setPage] = useState(1);
    const [results, setResults] = useState<Result[]>([]);

    const [type, setType] = useState("Movies");
    const [openDropdown, setOpenDropdown] = useState<"type" | "genre" | "year" | "country" | "sort" | null>(null);

    const [genre, setGenre] = useState<{ id: number, name: string }[]>([]);
    const [year, setYear] = useState<string[]>(["2026"]);
    const [country, setCountry] = useState<{ country: string, code: string }[]>([]);
    const [sort, setSort] = useState("vote_count.desc");
    const [allGenres, setAllGenres] = useState<{ id: number; name: string }[]>([]);

    const listRef = useRef<HTMLDivElement | null>(null);

    const [loadedImages, setLoadedImages] = useState<number[]>([]);
    const [loadingh, setLoading] = useState(true);
    const { user, loading, refreshUser } = useAuthContext();
    const addRecentlyViewed = useRecentlyViewed(user);

    const toggleGenre = (
        list: { id: number; name: string }[],
        setList: (val: { id: number; name: string }[]) => void,
        value: { id: number; name: string }
    ) => {
        setPage(1);
        if (list.some(item => item.id === value.id)) {
            setList(list.filter(item => item.id !== value.id));
        } else {
            setList([...list, value]);
        }
    };

    const toggleCountry = (
        list: { country: string; code: string }[],
        setList: (val: { country: string; code: string }[]) => void,
        value: { country: string; code: string }
    ) => {
        setPage(1);
        if (list.some(item => item.country === value.country)) {
            setList(list.filter(item => item.country !== value.country));
        } else {
            setList([...list, value]);
        }
    };

    const toggleSelection = (
        list: string[],
        setList: (val: string[]) => void,
        value: string
    ) => {
        setPage(1);
        if (list.includes(value)) {
            setList(list.filter(item => item !== value));
        } else {
            setList([...list, value]);
        }
    };

    const dropdownRef = useRef<HTMLDivElement>(null);
    // Schließen bei Klick außerhalb
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdown(null);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleClick = (p: any) => {
        setPage(p);
        if (listRef.current) {
            listRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const res = await fetch(`/api/fetchgenre?type=${type}`);
                if (!res.ok) throw new Error("Failed to fetch genres");

                const data = await res.json();
                setAllGenres(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Fehler beim Laden der Genres:", err);
                setAllGenres([]);
            }
        };

        fetchGenres();
    }, [type]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const url = `/api/discover?type=${type === "Movies" ? "movie" : "tv"}&page=${page}&country=${country.map(c => c.code).join(",")}&year=${year}&genres=${genre.map(g => g.id).join(",")}&sort_by=${sort}`;

                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

                const data = await response.json();
                setResults(data.results ?? []);
                return data;
            } catch (err) {
                console.error("Fehler beim Laden:", err);
                setResults([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [type, page, country, genre, year, sort]);


    const handleAdd = async (item: Result) => {
        // erweitertes Item mit media_type
        const newItem = {
            ...item,
            type: type === "Movies" ? "movie" : "tv",
        };

        addRecentlyViewed(newItem)
    };

    return (
        <div style={{ backgroundColor: "#111", padding: "10px" }}>
            <div className="List-container" id={sectionId} ref={listRef}>
                <h2 className="section-heading">Find Your Next Watch</h2>
                <div className="filters" ref={dropdownRef}>
                    <div className="flex items-center gap-2 text-base sm:text-lg font-semibold text-gray-300">
                        <Funnel className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        <span className="text-gray-300">Filter</span>
                    </div>

                    {/* Type Dropdown (Single) */}
                    <div className="dropdown">
                        <button
                            className="dropdown-button type"
                            onClick={() => setOpenDropdown(openDropdown === "type" ? null : "type")}
                        >
                            <FontAwesomeIcon icon={faClapperboard} className="mr-2 text-yellow-400" />
                            {type} <span className="dropdown-arrow">▼</span>
                        </button>
                        {openDropdown === "type" && (
                            <ul className="dropdown-menu">
                                <li>
                                    <button onClick={() => { setType("Movies"); setOpenDropdown(null); setPage(1); setGenre([]) }}>
                                        <FontAwesomeIcon icon={faClapperboard} className="mr-2" /> Movies
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => { setType("TV Shows"); setOpenDropdown(null); setPage(1); setGenre([]) }}>
                                        <FontAwesomeIcon icon={faTv} className="mr-2" /> TV Shows
                                    </button>
                                </li>
                            </ul>
                        )}
                    </div>

                    {/* Genre Dropdown */}
                    <div className={`dropdown ${genre.length > 0 ? "active" : ""}`}>
                        <button
                            className="dropdown-button"
                            onClick={() => setOpenDropdown(openDropdown === "genre" ? null : "genre")}
                        >
                            <FontAwesomeIcon icon={faFire} className="mr-2 text-yellow-500" />
                            Genre <span className="dropdown-arrow">▼</span>
                        </button>
                        {openDropdown === "genre" && (
                            <ul className="dropdown-menu">
                                {allGenres.map((g) => (
                                    <li key={g.name}>
                                        <button
                                            onClick={() => toggleGenre(genre, setGenre, g)}
                                            className={genre.includes(g) ? "selected" : ""}
                                        >
                                            {g.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Year Dropdown */}
                    <div className={`dropdown ${year.length > 0 ? "active" : ""}`}>
                        <button
                            className="dropdown-button"
                            onClick={() => setOpenDropdown(openDropdown === "year" ? null : "year")}
                        >
                            <FontAwesomeIcon icon={faCalendarAlt} className="mr-2 text-yellow-400" />
                            Year <span className="dropdown-arrow">▼</span>
                        </button>
                        {openDropdown === "year" && (
                            <ul className="dropdown-menu">
                                {[
                                    "2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016",
                                    "2015", "2014", "2013", "2012", "2011", "2010", "2009", "2008", "2007", "2006",
                                    "2005", "2004", "2003", "2002", "2001", "2000", "1999", "1998", "1997", "1996",
                                    "1995", "1994", "1993", "1992", "1991", "1990"
                                ].map((y) => (
                                    <li key={y}>
                                        <button
                                            onClick={() => toggleSelection(year, setYear, y)}
                                            className={year.includes(y) ? "selected" : ""}
                                        >
                                            {y}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Country Dropdown */}
                    <div className={`dropdown ${country.length > 0 ? "active" : ""}`}>
                        <button
                            className="dropdown-button"
                            onClick={() => setOpenDropdown(openDropdown === "country" ? null : "country")}
                        >
                            <FontAwesomeIcon icon={faGlobe} className="mr-2 text-yellow-400" />
                            Country <span className="dropdown-arrow">▼</span>
                        </button>
                        {openDropdown === "country" && (
                            <ul className="dropdown-menu">
                                {productionCountries.map((c) => (
                                    <li key={c.country}>
                                        <button
                                            onClick={() => toggleCountry(country, setCountry, c)}
                                            className={country.includes(c) ? "selected" : ""}
                                        >
                                            {c.country}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <div className={`dropdown ${sort ? "active" : ""}`}>
                        <button
                            className="dropdown-button"
                            onClick={() =>
                                setOpenDropdown(openDropdown === "sort" ? null : "sort")
                            }
                        >
                            <FontAwesomeIcon icon={faSort} className="mr-2 text-yellow-400" />
                            Sort by <span className="dropdown-arrow">▼</span>
                        </button>

                        {openDropdown === "sort" && (
                            <ul className="dropdown-menu">
                                {[
                                    {
                                        key: type === "Movies" ? "primary_release_date.desc" : "first_air_date.desc",
                                        label: "Release Date (Newest)",
                                    },
                                    {
                                        key: type === "Movies" ? "primary_release_date.asc" : "first_air_date.asc",
                                        label: "Release Date (Oldest)",
                                    },
                                    {
                                        key: "popularity.desc",
                                        label: "Popularity (High → Low)",
                                    },
                                    {
                                        key: "popularity.asc",
                                        label: "Popularity (Low → High)",
                                    },
                                    {
                                        key: "vote_count.desc",
                                        label: "Vote Count (High → Low)",
                                    },
                                    {
                                        key: "vote_count.asc",
                                        label: "Vote Count (Low → High)",
                                    },
                                    ...(type === "Movies"
                                        ? [
                                            { key: "revenue.desc", label: "Revenue (High → Low)" },
                                            { key: "revenue.asc", label: "Revenue (Low → High)" },
                                        ]
                                        : []
                                    ),
                                ].map((opt) => (
                                    <li key={opt.key}>
                                        <button
                                            onClick={() => {
                                                setSort(opt.key);
                                                setOpenDropdown(null);
                                                setPage(1)
                                            }}
                                            className={sort === opt.key ? "selected" : ""}
                                        >
                                            {opt.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                </div>
                {loadingh ? (
                    <div className="gallery-grid">
                        {Array.from({ length: 20 }).map((_, i) => (
                            <div key={i} className="animate-pulse bg-gray-700 rounded-xl h-[280px] w-full"></div>
                        ))}
                    </div>
                ) : (
                    <div className="gallery-grid">
                        {results.map((it) => {
                            const href =
                                type === "Movies"
                                    ? `/movie/${it.id}#discover`
                                    : type === "TV Shows"
                                        ? `/serie/${it.id}-1-1#discover`
                                        : "#";

                            const title = it.title || it.name || "Untitled";
                            const src = imgUrl(it.poster_path || it.backdrop_path, "w342");
                            const year = it.first_air_date || it.release_date;

                            return (
                                <Link
                                    href={href}
                                    key={`${type}-${it.id}`}
                                    className="gallery-item"
                                    aria-label={title}
                                    onClick={() =>
                                        handleAdd(it)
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
                                                    {allGenres
                                                        .filter((g) => Array.isArray(it.genre_ids) && it.genre_ids.includes(g.id))
                                                        .map((g) => (
                                                            <span key={g.id} className="genre">
                                                                {g.name}
                                                            </span>
                                                        ))}
                                                </p>
                                                <p className="overview">
                                                    {(it.overview && it.overview.slice(0, 100)) ||
                                                        "No description..."}
                                                    ...
                                                </p>
                                                {/* <button className="watch-btn">▶ Watch Now</button> */}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Untere Infos bleiben normal sichtbar */}
                                    <div className="hidden sm:block mt-2 text-sm">
                                        <span className="block text-gray-200 font-medium truncate">
                                            {title}
                                        </span>
                                        <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                                            <span>{year.slice(0, 4) ?? "—"}</span>
                                            <span>•</span>
                                            <span className="flex items-center gap-1 text-yellow-500 font-medium">
                                                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                                {it.vote_average ? it.vote_average.toFixed(1) : "—"}
                                            </span>
                                            <span>•</span>
                                            <span className="px-2 py-0.5 rounded-md bg-gray-700 text-gray-200 text-xs">
                                                {type === "Movies" ? "Movie" : "TV"}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
                {Array.isArray(results) && results.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-12 w-12 mb-4 text-gray-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 13h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5l2 2h5a2 2 0 012 2v12a2 2 0 01-2 2z"
                            />
                        </svg>
                        <h3 className="text-lg font-semibold text-gray-200">No results found</h3>
                        <p className="text-sm text-gray-400 mt-1">
                            Try a different filter.
                        </p>
                    </div>
                )}
                {results.length > 0 && (
                    <section className="pages">
                        {[page - 1, page, page + 1].map(
                            (p) =>
                                p > 0 && (
                                    <div
                                        key={p}
                                        className={`page-item ${page === p ? "active" : ""}`}
                                        onClick={() => handleClick(p)}
                                    >
                                        {p}
                                    </div>
                                )
                        )}
                    </section>
                )}

            </div>
        </div >
    )
}