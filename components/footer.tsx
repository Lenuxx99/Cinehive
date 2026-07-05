"use client"

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-[#0b0b14] text-gray-400 py-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <div>
                        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Image
                                src="/bee1.png"
                                alt="CineHive Logo"
                                width={40}
                                height={40}
                                priority
                            />
                            <span style={{ fontSize: "1.25rem", fontWeight: "700", color: "white" }}>
                                CineHive
                            </span>
                        </Link>
                    </div>
                    <p className="mt-2 text-sm">
                        Your platform for movies & series.
                    </p>
                </div>

                <div className="flex flex-col space-y-2">
                    <Link href="/" className="hover:text-white transition">Home</Link>
                    <Link href="/#discover" className="hover:text-white transition">Movies</Link>
                    <Link href="/#discover" className="hover:text-white transition">Series</Link>
                </div>

                <div>
                    <p className="font-semibold text-white mb-3">Follow us</p>
                    <div className="flex space-x-4 text-lg">
                        <a href="#" className="hover:text-white transition">🌐</a>
                        <a href="#" className="hover:text-white transition">🐦</a>
                        <a href="#" className="hover:text-white transition">📘</a>
                        <a href="#" className="hover:text-white transition">▶️</a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
                © 2025 CineHive. All rights reserved.
            </div>
        </footer>
    );
}
