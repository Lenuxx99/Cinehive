"use client"

import "@/styles/MovieInfo.css";

export default function MovieInfo({ movie }: { movie: any }) {
    return (
        <div
            className="movie-info"
            style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`,
            }}
            id = "discover"
        >
            {/* Overlay */}
            <div className="mi-overlay" />
            <div className="mi-hero-fade" />
            <div className="mi-hero-fade1" />
            <div className="mi-hero-fade2" />
            <div className="mi-hero-fade3" />
            <div className="content">
                {/* Poster */}
                <img
                    src={
                        movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : "/placeholder.png"
                    }
                    alt={movie.title}
                    className="poster"
                />

                {/* Textinfos */}
                <div className="details">
                    <h1 className="title">{movie.title}</h1>
                    <p className="tagline">{movie.tagline}</p>

                    <div className="meta">
                        <span>📅 {movie.release_date}</span>
                        <span>⏱ {movie.runtime} min</span>
                        <span>⭐ {movie.vote_average} ({movie.vote_count} votes)</span>
                        <span>🎬 {movie.genres.map((g: any) => g.name).join(", ")}</span>
                    </div>

                    <p className="overview">{movie.overview}</p>

                    <div className="production">
                        <h2>Production</h2>
                        <div className="companies">
                            {movie.production_companies.map((company: any) => (
                                <div key={company.id} className="company">
                                    {company.logo_path && (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                                            alt={company.name}
                                            className="company-logo"
                                        />
                                    )}
                                    <span>{company.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {movie.homepage && (
                        <a
                            href={movie.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="homepage-btn"
                        >
                            Visit Official Site
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
