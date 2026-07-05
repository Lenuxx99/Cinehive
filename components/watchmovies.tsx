"use client"

import { useState } from "react"
import "@/styles/watchmovies.css";
import { FaVideo, FaServer, FaFilm } from "react-icons/fa";
import { useAuthContext } from "@/app/providers";

type WatchMovieProps = {
    movie: any;
};

export default function WatchMovies({ movie }: WatchMovieProps) {
    const [src, setSrc] = useState(`https://vidsrc-embed.ru/embed/movie/${movie.id}`);
    const [selected, setSelected] = useState(1); // nur die Server-ID merken
    const [toast, setToast] = useState<{ type: "error" | "success"; message: string } | null>(null);
    const { user, loading, refreshUser } = useAuthContext();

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
                    title: movie.title,
                    type: "movie",
                    release: movie.release_date,
                    rating: movie.vote_average,
                    backdrop: movie.poster_path,
                    id: movie.id,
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
                    {movie.title}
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
                src={src}
                frameBorder="0"
                allow="autoplay"
                allowFullScreen
                style={{ width: "100%", height: "500px", marginTop: "10px" }}
            />
            <div className="server-message">
                If the current server doesn&apos;t work, please try other servers below.
            </div>
            <div
                className="video-buttons"
                style={{
                    display: "flex",
                    gap: "5px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                <button
                    style={{
                        display: "flex",
                        alignItems: "center",
                        color: selected === 1 ? "goldenrod" : "",
                        border: selected === 1 ? "1px solid goldenrod" : "",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        background: "transparent",
                        cursor: "pointer"
                    }}
                    onClick={() => {
                        setSrc(`https://vidsrc-embed.ru/embed/movie/${movie.id}`);
                        setSelected(1);
                    }}
                >
                    <FaVideo style={{ marginRight: "6px" }} /> Server 1
                </button>

                <button
                    style={{
                        color: selected === 2 ? "goldenrod" : "",
                        border: selected === 2 ? "1px solid goldenrod" : ""
                    }}
                    onClick={() => {
                        setSrc(`https://player.vidplus.to/embed/movie/${movie.id}?autoplay=true&poster=false&title=false&watchparty=false&chromecast=true&servericon=true&setting=true&pip=true&primarycolor=BEA213&secondarycolor=9F9BFF&iconcolor=FFFFFF&logourl=https%3A%2F%2Fi.ibb.co%2F67wTJd9R%2Fpngimg-com-netflix-PNG11.png&font=Roboto&fontcolor=FFFFFF&fontsize=20&opacity=0.5`);
                        setSelected(2);
                    }}
                >
                    <FaVideo style={{ marginRight: "6px" }} /> Server 2
                </button>

                <button
                    style={{
                        color: selected === 3 ? "goldenrod" : "",
                        border: selected === 3 ? "1px solid goldenrod" : ""
                    }}
                    onClick={() => {
                        setSrc(`https://www.vidking.net/embed/movie/${movie.id}?color=ffa500&autoPlay=true`);
                        setSelected(3);
                    }}
                >
                    <FaVideo style={{ marginRight: "6px" }} /> Server 3
                </button>

                <button
                    style={{
                        color: selected === 4 ? "goldenrod" : "",
                        border: selected === 4 ? "1px solid goldenrod" : ""
                    }}
                    onClick={() => {
                        setSrc(`https://www.2embed.cc/embed/${movie.id}`);
                        setSelected(4);
                    }}
                >
                    <FaVideo style={{ marginRight: "6px" }} /> Server 4
                </button>

                <button
                    style={{
                        color: selected === 5 ? "goldenrod" : "",
                        border: selected === 5 ? "1px solid goldenrod" : ""
                    }}
                    onClick={() => {
                        setSrc(`https://moviesapi.club/movie/${movie.id}`);
                        setSelected(5);
                    }}
                >
                    <FaVideo style={{ marginRight: "6px" }} /> Server 5
                </button>
            </div>
        </div>
    );
}
