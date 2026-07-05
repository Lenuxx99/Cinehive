"use client";

import { useEffect, useState } from "react";
import "@/styles/watchserie.css";
import { FaVideo } from "react-icons/fa";
import { useAuthContext } from "@/app/providers";
type ServerButtonsProps = {
    serie: any;
    season: number;
    episode: number;
};

export default function ServerButtons({ serie, season, episode }: ServerButtonsProps) {
    const [selected, setSelected] = useState(1);
    const [open, setOpen] = useState(false);
    const [src, setSrc] = useState(
        `https://vidsrc-embed.ru/embed/tv/${serie.id}/${season}/${episode}`

    );
    const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);
    const [seasonData, setSeasonData] = useState<any>(null);
    const { user, loading, refreshUser } = useAuthContext();
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`/api/episodeDetails?id=${serie.id}&season=${season}`);
                if (!res.ok) throw new Error("Failed to fetch season details");

                const data = await res.json();
                setSeasonData(data);
            } catch (err) {
                console.error("Error loading season details:", err);
            }
        };
        fetchData();
    }, [serie.id, season]);

    const addFavorites = async () => {
        if (!user) {
            setToast({ type: "error", message: "🚫 Opps!! Please login to add favorites." });
            setTimeout(() => setToast(null), 2000);
            return;
        }

        try {
            const res = await fetch("/api/users/favorites", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: serie.name,
                    type: "tv",
                    release: serie.last_air_date,
                    rating: serie.vote_average,
                    backdrop: serie.poster_path,
                    id: serie.id,
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                setToast({ type: "error", message: `⚠️ ${data.error || "Something went wrong"}` });
            } else {
                setToast({ type: "success", message: `${data.message}` });
            }
        } catch (err) {
            console.error(err);
            setToast({ type: "error", message: "⚠️ Network error" });
        }

        setTimeout(() => setToast(null), 2000);
    };

    return (
        <div className="cinema">
            <div
                className="breadcrumb-row"
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "20px"
                }}
            >
                <div className="breadcrumb">
                    {serie.name} › Season {season} › Episode {episode}
                </div>

                <button
                    className="favorite-btn"
                    onClick={addFavorites}
                    style={{
                        backgroundColor: "transparent",
                        color: "darkgoldenrod",
                        padding: "5px 12px",
                        borderRadius: "6px",
                        border: "2px solid darkgoldenrod",
                        cursor: "pointer",
                        fontWeight: "bold",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "14px"
                    }}
                >
                    ⭐ Add to Favorites
                </button>
                {/* Hinweis anzeigen */}
                {toast && (
                    <div
                        className={`fixed bottom-4 left-4 px-4 py-2 rounded-lg shadow-lg animate-fade-in ${toast.type === "error" ? "bg-red-500 text-white" : "bg-yellow-500 text-black"
                            }`}
                        style={{ zIndex: 5000 }}
                    >
                        {toast.message}
                    </div>
                )}
            </div>
            <iframe
                className="videoIframe"
                src={src}
                frameBorder="0"
                allowFullScreen
                style={{ width: "100%", height: "500px", marginTop: "10px" }}
            ></iframe>



            <div className="server-message">
                If the current server doesn't work, please try other servers below.
            </div>

            {/* Server Buttons */}
            <div
                className="video-buttons"
                style={{
                    display: "flex",
                    gap: "5px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                {[
                    { id: 1, url: "https://vidsrc-embed.ru/embed/tv" },
                    { id: 2, url: "https://player.vidplus.to/embed/tv" },
                    { id: 3, url: "https://www.vidking.net/embed/tv" },
                    { id: 4, url: "https://www.2embed.cc/embedtv" },
                    { id: 5, url: "https://www.NontonGo.win/embed/tv" },
                ].map((server) => (
                    <button
                        key={server.id}
                        style={{
                            color: selected === server.id ? "goldenrod" : "",
                            border: selected === server.id ? "1px solid goldenrod" : "",
                        }}
                        onClick={() => {
                            setSrc(`${server.url}/${serie.id}/${season}/${episode}?autoplay=true`);
                            setSelected(server.id);
                        }}
                    >
                        <FaVideo style={{ marginRight: "6px" }} /> Server {server.id}
                    </button>
                ))}
            </div>

            {/* Episoden-Liste */}
            {/* Season Dropdown */}
            <div className="season-dropdown">
                {/* Button */}
                <button
                    className="season-btn"
                    onClick={() => setOpen(!open)}
                >
                    Season {season}
                    <span>▼</span>
                </button>

                {/* Dropdown-Liste */}
                {open && (
                    <ul className="season-list">
                        {serie.seasons
                            .filter((s: any) => s.season_number !== 0)
                            .map((s: any) => (
                                <li
                                    key={s.id}
                                    className={`season-item ${s.season_number === season ? "active" : ""}`}
                                    onClick={() => {
                                        window.location.href = `/serie/${serie.id}-${s.season_number}-1`;
                                    }}
                                >
                                    Season {s.season_number}{" "}
                                    {s.air_date ? `(${s.air_date.split("-")[0]})` : ""}
                                </li>
                            ))}
                    </ul>
                )}
            </div>
            <div className="episodes-grid">
                {seasonData?.episodes.map((ep: any) => {
                    const isReleased =
                        ep.air_date && new Date(ep.air_date) <= new Date();

                    return (
                        <div
                            key={ep.id}
                            className={`episode-card ${episode === ep.episode_number ? "active" : ""}`}
                            onClick={() =>
                                isReleased &&
                                (window.location.href = `/serie/${serie.id}-${season}-${ep.episode_number}`)
                            }
                            style={{ cursor: isReleased ? "pointer" : "not-allowed" }}
                        >
                            {ep.still_path && (
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${ep.still_path}`}
                                    alt={ep.name}
                                    className="ep-image"
                                />
                            )}

                            <div className="episode-content">
                                <span className="ep-number">Episode {ep.episode_number}</span>
                                <span className="ep-name">
                                    {isReleased ? ep.name : `On ${ep.air_date}`}
                                </span>

                                <p className="ep-overview">
                                    {ep.overview || "No overview available."}
                                </p>

                                <div className="ep-details">
                                    {ep.runtime && <span>⏱ {ep.runtime} min</span>}
                                    <span>
                                        ⭐ {ep.vote_average.toFixed(1)} ({ep.vote_count} votes)
                                    </span>
                                </div>
                            </div>
                        </div>
                    );

                })}
            </div>
        </div>
    );
}
