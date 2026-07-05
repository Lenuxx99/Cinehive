import { notFound } from "next/navigation";
import type { Metadata } from 'next'
import MoviePage_ from "@/components/moviesPage"
import MayLike from "@/components/othersmovies";
import Footer from "@/components/footer";
import Watchmovies from "@/components/watchmovies"
import Movieinfo from "@/components/movieinfo"
import CommentSection from "@/components/moviesCommentSection";
type Props = {
  params: Promise<{ movieId: string }>
}

export async function generateMetadata(
  { params }: Props,
): Promise<Metadata> {
  const movieId = (await params).movieId

  try {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=1b793e927f6275d98b7f0841d2946477`);
    if (!res.ok) return notFound();

    const movie = await res.json();

    return {
      title: movie.title || "cinehive",
      description: movie.overview || "cinehive Unlimited movies and TV shows",
      keywords: movie.genres?.map((g: any) => g.name).join(", "),
      metadataBase: new URL("https://cinehive.watch"),

      openGraph: {
        type: "video.tv_show",
        title: movie.title, // besser `title` statt `name`
        description: movie.overview,
        url: `${process.env.url}/movie/${movie.id}`,
        siteName: "cinehive",
        images: movie.poster_path
          ? [`https://image.tmdb.org/t/p/w780${movie.poster_path}`]
          : [],
      },
      twitter: {
        card: "summary_large_image",
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path
          ? [`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`]
          : [],
      },
      alternates: {
        canonical: `https://cinehive.watch/movie/${movie.id}`,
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

export default async function MoviePage({ params }: Props) {
  //   const { movieId } = params; //const movieId = params.movieId;
  const awaitedParams = await Promise.resolve(params);

  if (!awaitedParams?.movieId) {
    return <p>Fehler: Keine Movie ID gefunden!</p>;
  }
  const movieId = awaitedParams.movieId

  const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=1b793e927f6275d98b7f0841d2946477`);
  if (!res.ok) return notFound();

  const movie = await res.json();

  return (
    <div className="bg-[#111]">
      <MoviePage_ />
      <Movieinfo movie={movie} />
      <Watchmovies movie={movie} />
      <CommentSection movieId={movieId} />
      <MayLike movieId={movieId} />
      <Footer />
    </div>
  );
}
