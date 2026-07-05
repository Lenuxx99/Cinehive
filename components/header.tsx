"use client"

import Image from "next/image"
import Search_box from "@/components/search_box";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowDown } from "@fortawesome/free-solid-svg-icons"
import "@/styles/header.css"
import Link from "next/link";
import { createAvatar } from "@dicebear/core";
import { adventurer } from "@dicebear/collection";
import { useEffect, useState } from "react";
import { FaComment, FaThumbsUp } from "react-icons/fa";
import { RefreshCcw, Star, X } from "lucide-react";
import { useAuthContext } from "@/app/providers";
import { Oval } from 'react-loader-spinner'

type Favorite = {
    tmdbId: number;
    title: string;
    type: string;
    year: string;
    rating: number;
    backdrop: string;
};


export default function PagesHeader({ setLoginFenster }: { setLoginFenster: any }) {
    const [open, setOpen] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showFavorites, setShowFavorites] = useState(false);
    const { user, loading, refreshUser } = useAuthContext();
    const [filterType, setFilterType] = useState<"all" | "movie" | "tv">("all");
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const [isRotating, setIsRotating] = useState(false);
    const [loadingFavorites, setLoadingFavorites] = useState(false);
    const [currentUserData, setCurrentUserData] = useState<any>({})
    const [profileLoading, setProfileLoading] = useState(false)

    const handleRemove = async (key: string | number) => {
        try {
            const res = await fetch(`/api/users/favorites`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: key,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                setFavorites((prev) => prev.filter((e) => e.tmdbId !== key)); // ✅ richtig
            } else {
                console.error(data.message);
            }
        } catch (err) {
            console.error("Error removing favorite:", err);
        }
    };

    useEffect(() => {
        if (!showProfile) return;
        const getProfileData = async () => {
            try {
                setProfileLoading(true);
                const result = await fetch(`/api/users`);

                if (!result.ok) {
                    console.log("fetch error");
                    return;
                }

                const response = await result.json();
                setCurrentUserData(response);
            } catch (err) {
                console.error(err);
            } finally {
                setProfileLoading(false)
            }
        }
        getProfileData();
    }, [showProfile]);
    useEffect(() => {
        const showfavorites = async () => {
            if (!showFavorites) return
            setLoadingFavorites(true)
            try {
                const result = await fetch(`/api/users/favorites?type=all`);

                if (!result.ok) {
                    console.log("fetch error");
                    return;
                }

                const response = await result.json();
                setFavorites(response);
            } catch (err) {
                console.error(err);
            } finally {
                setLoadingFavorites(false)
            }
        }
        showfavorites();
    }, [showFavorites, filterType]);
    return (
        <section className="menu-container hero">
            {/* <div className="img-fluid hero-bg">
                {loading && (
                    <div className="flex items-center justify-center w-full h-full animate-pulse bg-gray-700 text-white absolute">
                    </div>
                )}

                <div className="video-container">
                    <video
                        className="video-bg"
                        autoPlay
                        muted
                        loop
                        playsInline
                        onLoadedData={() => setLoading(false)}
                    >
                        <source src="/video-small.mp4" type="video/mp4" />
                    </video>
                </div>
            </div> */}
            <div className="hero-overlay" />
            <div className="hero-fade"></div>
            <div className="hero-fade1"></div>
            <div className="hero-logo">
                <Link
                    href="/"
                    className="flex items-center gap-1 p-3 text-xl font-bold sm:p-3 sm:text-xl text-lg p-2"
                >
                    <Image src="/bee1.png" alt="CineHive Logo" width={40} height={40} />
                    <span>CineHive</span>
                </Link>

                <div className="flex justify-center text-center gap-3 p-2">
                    <Link href="/donation" className="donation-btn">
                        💛 Donation
                    </Link>
                    {/* <button
                        onClick={() => window.open(smartlink, "_blank")}
                        className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-black font-semibold px-4  rounded-lg shadow cursor-pointer"
                    >
                        Continue Ad
                    </button> */}
                    {loading ? (

                        <div className="flex items-center justify-center w-[88px] h-[36px] rounded-lg bg-[#171717]/80 backdrop-blur-sm">
                            <Oval
                                height={20}
                                width={20}
                                color="#facc15"
                                secondaryColor="#f97316"
                                strokeWidth={4}
                                strokeWidthSecondary={4}
                                ariaLabel="loading"
                            />
                        </div>

                    ) : !user ? (
                        <button
                            onClick={() => setLoginFenster(true)}
                            className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-black font-semibold px-4 py-1 rounded-lg shadow cursor-pointer"
                        >
                            Login
                        </button>
                    ) : (
                        <div className="relative">
                            <button
                                className="flex items-center gap-2"
                                onClick={() => setOpen((prev) => !prev)}
                            >
                                <div
                                    className="w-8 h-8 rounded-full border border-yellow-500 cursor-pointer"
                                    dangerouslySetInnerHTML={{
                                        __html: createAvatar(adventurer, { seed: user.avatar, size: 32 }).toString(),
                                    }}
                                />
                            </button>

                            {open && (
                                <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-yellow-600 rounded-xl shadow-xl z-50 overflow-hidden">
                                    <button
                                        className="flex items-center w-full px-4 py-2 text-left text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200 cursor-pointer"
                                        onClick={() => {
                                            setShowProfile(true);
                                            setOpen(false);
                                        }}
                                    >
                                        👤 <span className="ml-2">Profile</span>
                                    </button>

                                    <button
                                        className="flex items-center w-full px-4 py-2 text-left text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200 cursor-pointer"
                                        onClick={() => {
                                            setShowFavorites(true);
                                            setOpen(false);
                                        }}
                                    >
                                        ⭐ <span className="ml-2">Favorites</span>
                                    </button>

                                    <Link
                                        href="/#recentlyviewed"
                                        className="flex items-center w-full px-4 py-2 text-left text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200 cursor-pointer"
                                        onClick={() => setOpen(false)}
                                    >
                                        👀 <span className="ml-2">Recently viewed</span>
                                    </Link>

                                    <button
                                        className="flex items-center w-full px-4 py-2 text-left text-gray-300 hover:bg-red-600 hover:text-white transition-colors duration-200 cursor-pointer"
                                        onClick={async () => {
                                            localStorage.removeItem("token");

                                            await fetch("/api/logout", {
                                                method: "POST",
                                                credentials: "include",
                                            });

                                            window.location.reload();
                                        }}
                                    >
                                        🚪 <span className="ml-2">Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            {showFavorites && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <div
                        className="bg-[#111] text-white rounded-2xl p-6 w-[1000px] shadow-2xl relative overflow-y-auto"
                        style={{ height: loadingFavorites ? "70vh" : favorites.length > 0 ? "70vh" : "70vh" }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setShowFavorites(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white cursor-pointer text-xl transition"
                        >
                            ✕
                        </button>

                        {/* <div className="absolute top-3 left-8 group">
                            <button
                                onClick={handleClick}
                                className="w-9 h-9 flex items-center justify-center rounded-full 
                    bg-[#1e1e1e] border border-gray-600 
                    text-gray-300 hover:text-yellow-400 hover:border-yellow-500
                    shadow-sm transition cursor-pointer"
                                aria-label="Reload"
                            >
                                <RefreshCcw
                                    className={`w-4 h-4 ${isRotating ? "animate-spin-once" : ""}`}
                                />
                            </button>

                            <span
                                className="absolute -bottom-7 left-1/2 -translate-x-1/2 
                    bg-black text-xs text-gray-300 px-2 py-1 rounded 
                    opacity-0 group-hover:opacity-100 transition"
                            >
                                Reload
                            </span>
                        </div> */}

                        {loadingFavorites ? (
                            <div className="flex items-center justify-center h-full">
                                <Oval
                                    height={32}
                                    width={32}
                                    color="#facc15"
                                    secondaryColor="#f97316"
                                    strokeWidth={4}
                                    strokeWidthSecondary={4}
                                    ariaLabel="loading"
                                />
                            </div>
                        ) : favorites && favorites.length > 0 ? (
                            <div>
                                <div className="flex justify-center gap-4 mb-8 mt-10">
                                    {["all", "movie", "tv"].map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => setFilterType(type as "all" | "movie" | "tv")}
                                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 shadow-sm border cursor-pointer ${filterType === type
                                                ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-black border-yellow-500 shadow-lg scale-105"
                                                : "bg-[#1e1e1e] text-gray-300 border-gray-700 hover:bg-[#2a2a2a] hover:text-white hover:scale-105"
                                                }`}
                                        >
                                            {type === "all" ? "All" : type === "movie" ? "Movies" : "TV Shows"}
                                        </button>
                                    ))}
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2 px-2">
                                    {favorites
                                        .filter((fav: any) => filterType === "all" || fav.type === filterType)
                                        .map((fav: any, index: number) => {
                                            const href =
                                                fav.type === "tv"
                                                    ? `/serie/${fav.tmdbId}-1-1#discover`
                                                    : fav.type === "movie"
                                                        ? `/movie/${fav.tmdbId}#discover`
                                                        : "#";

                                            const title = fav.title || fav.name || "Untitled";
                                            const src = fav.backdrop
                                                ? `https://image.tmdb.org/t/p/w342${fav.backdrop}`
                                                : "/placeholder.png";

                                            return (
                                                <div
                                                    key={`${fav.type}-${fav.tmdbId}-${index}`}
                                                    className="relative group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-[#222] bg-[#1a1a1a]"
                                                >
                                                    <button
                                                        onClick={() => handleRemove(fav.tmdbId)}
                                                        className="absolute top-2 right-2 bg-black/70 hover:bg-red-600 rounded-full p-1.5 z-10 cursor-pointer transition"
                                                        aria-label="Remove"
                                                    >
                                                        <X className="w-4 h-4 text-white" />
                                                    </button>

                                                    <Link href={href} aria-label={title}>
                                                        <div className="relative">
                                                            <Image
                                                                src={src}
                                                                alt={title}
                                                                width={150}
                                                                height={220}
                                                                sizes="(max-width: 768px) 40vw, (max-width: 1200px) 20vw, 150px"
                                                                className="object-cover w-full h-56 rounded-md transition-transform duration-300 group-hover:scale-105"
                                                                placeholder="blur"
                                                                blurDataURL="/placeholder.png"
                                                            />

                                                            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                                <div className="text-4xl mb-2 drop-shadow-lg">▶</div>
                                                                <p className="text-center text-white font-semibold text-base px-2 drop-shadow-md truncate w-4/5">
                                                                    {title}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                </div>
                                            );
                                        })}
                                </div>
                            </div>
                        ) : (
                            <p className="text-gray-400 text-center mt-10">No favorites added yet.</p>
                        )}
                    </div>
                </div>
            )}


            {showProfile && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-[#111] text-white rounded-2xl p-6 w-[420px] shadow-2xl relative">

                        {/* Close Button */}
                        <button
                            onClick={() => setShowProfile(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white cursor-pointer"
                        >
                            ✕
                        </button>

                        <h2 className="text-2xl font-bold mb-6 text-center text-[goldenrod]">
                            User Profile
                        </h2>

                        {profileLoading ? (
                            <div className="flex flex-col items-center gap-3 animate-pulse w-full">
                                <div className="w-24 h-24 rounded-full bg-gray-700" />

                                <div className="flex flex-col items-center gap-2 w-full">
                                    <div className="h-12 bg-gray-600 rounded" />
                                    <div className="h-12 bg-gray-600 rounded" />
                                </div>

                                <div className="grid grid-cols-2 gap-4 w-full mt-4">
                                    <div className="h-20 bg-gray-700 rounded-xl" />
                                    <div className="h-20 bg-gray-700 rounded-xl" />
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4">

                                {/* Avatar */}
                                <div
                                    className="w-24 h-24 rounded-full border-4 border-[goldenrod] shadow-md"
                                    dangerouslySetInnerHTML={{
                                        __html: createAvatar(adventurer, {
                                            seed: currentUserData?.avatar || "default",
                                            size: 96,
                                        }).toString(),
                                    }}
                                />

                                {/* User Info */}
                                <p className="text-lg">
                                    <span className="font-semibold text-[goldenrod]">Username:</span>{" "}
                                    {currentUserData?.name || "—"}
                                </p>

                                <p className="text-lg">
                                    <span className="font-semibold text-[goldenrod]">Email:</span>{" "}
                                    {currentUserData?.email || "—"}
                                </p>

                                {/* Activity Section */}
                                <div className="mt-6 w-full">
                                    <h3 className="text-xl font-semibold text-center text-[goldenrod] mb-4">
                                        Activities
                                    </h3>

                                    <div className="grid grid-cols-2 gap-4">

                                        {/* Comments */}
                                        <div className="flex flex-col items-center bg-[#1a1a1a] rounded-xl p-4 border border-gray-700 shadow hover:shadow-lg transition">
                                            <FaComment className="text-[goldenrod] text-2xl mb-2" />
                                            <p className="text-3xl font-bold text-[goldenrod]">
                                                {currentUserData?.comments_number || 0}
                                            </p>
                                            <p className="text-sm text-gray-400">Comments</p>
                                        </div>

                                        {/* Likes */}
                                        <div className="flex flex-col items-center bg-[#1a1a1a] rounded-xl p-4 border border-gray-700 shadow hover:shadow-lg transition">
                                            <FaThumbsUp className="text-[goldenrod] text-2xl mb-2" />
                                            <p className="text-3xl font-bold text-[goldenrod]">
                                                {currentUserData?.liked_number || 0}
                                            </p>
                                            <p className="text-sm text-gray-400">Likes</p>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <div className="search_box hero-content">
                <p className="tagline1">Discover Movies & TV Shows — fast and easy.</p>
                <Search_box />
                <a href="#discover" className="hero-scroll" aria-label="Nach unten scrollen">
                    <FontAwesomeIcon icon={faArrowDown} />
                </a>
            </div>
        </section>
    )
}