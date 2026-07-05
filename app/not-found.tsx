import HomePage from "@/components/homePage";
import Footer from "../components/footer";
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-[#111] text-white">
            <HomePage />

            <section className="flex min-h-[55vh] items-center bg-[#111] justify-center px-6 py-20">
                <div className="w-full max-w-3xl rounded-[28px]  bg-white/5 p-8 py-14 text-center shadow-[0_0_40px_rgba(0,0,0,0.35)] backdrop-blur-sm md:px-14">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-3xl font-bold text-red-500">
                        404
                    </div>

                    <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
                        Page not found
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
                        The requested page does not exist, has been moved, or the
                        link is incorrect. Check the address or go back to the
                        homepage.
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link
                            href="/"
                            className="rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                            Go to homepage
                        </Link>
                    </div>

                    <div className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">
                        Error code: 404 · Content not found
                    </div>
                </div>
            </section>

        </main>
    );
}