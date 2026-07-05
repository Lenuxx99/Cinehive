import { notFound } from "next/navigation";
import SeriePage from "@/components/seriesPage"
import type { Metadata } from "next";
import MayLike from "@/components/otherseries";
import Footer from "@/components/footer";
import Serieinfo from "@/components/serieinfo"
import Watchserie from "@/components/watchserie"
import CommentSection from "@/components/commentSection";
type SerieProps = {
    params: Promise<{ serieId: string }>
}
export async function generateMetadata({ params }: SerieProps): Promise<Metadata> {
    const awaitedParams = await params;

    try {
        const awaitedParams = await params;

        const [id, season, episode] = awaitedParams.serieId.split("-").map(Number);
        console.log(season)
        console.log(episode)
        const res = await fetch(
            `https://api.themoviedb.org/3/tv/${id}?api_key=1b793e927f6275d98b7f0841d2946477`
        );

        if (!res.ok) return notFound();
        const serie = await res.json();
        return {
            title: serie.name || "cinehive",
            description: serie.overview || "cinehive Unlimited movies and TV shows",
            keywords: serie.genres?.map((g: any) => g.name).join(", "),
            metadataBase: new URL("https://cinehive.watch"),
            openGraph: {
                type: "video.tv_show",
                title: serie.name,
                description: serie.overview,
                url: `https://cinehive.watch/serie/${serie.id}-${season}-${episode}`,
                siteName: "CimaWatch",
                images: serie.poster_path
                    ? [`https://image.tmdb.org/t/p/w780${serie.poster_path}`]
                    : [],
            },
            twitter: {
                card: "summary_large_image",
                title: serie.name,
                description: serie.overview,
                images: serie.backdrop_path
                    ? [`https://image.tmdb.org/t/p/w780${serie.backdrop_path}`]
                    : [],
            },
            alternates: {
                canonical: `https://cinehive.watch/serie/${serie.id}-${season}-${episode}`,
            },
            icons: {
                icon: "/favicon.ico", // Standard
                shortcut: "/favicon-16x16.png",
                apple: "/apple-touch-icon.png",
            },
        };
    } catch (error) {
        console.error("Fehler beim Laden der Metadaten:", error);
        return {
            title: "cinehive",
            description: "cinehive Unlimited movies and TV shows",
        };
    }
}
export default async function MoviePage({ params }: SerieProps) {
    const awaitedParams = await params;

    if (!awaitedParams?.serieId) {
        return <p>Fehler: Keine Serie ID gefunden!</p>;
    }

    const [id, season, episode] = awaitedParams.serieId.split("-").map(Number);

    const res = await fetch(
        `https://api.themoviedb.org/3/tv/${id}?api_key=1b793e927f6275d98b7f0841d2946477`
    );

    if (!res.ok) return notFound();

    const serie = await res.json();

    return (
        <div className="bg-[#111]">
            <SeriePage />
            <Serieinfo serie={serie} />
            <Watchserie
                serie={serie}
                season={season}
                episode={episode}
            />
            <CommentSection serieId={serie.id} season={season} episode={episode} />
            <MayLike serieId = {id}/>
            <Footer />
        </div>

    );
}
