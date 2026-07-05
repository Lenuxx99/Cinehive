"use client";

import "@/styles/MovieInfo.css";

export default function SerieInfo({ serie }: { serie: any }) {
  return (
    <div
      className="movie-info"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/w1280${serie.backdrop_path})`,
      }}
      id="discover"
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
            serie.poster_path
              ? `https://image.tmdb.org/t/p/w500${serie.poster_path}`
              : "/placeholder.png"
          }
          alt={serie.name}
          className="poster"
        />

        {/* Textinfos */}
        <div className="details">
          <h1 className="title">{serie.name}</h1>
          <p className="tagline">{serie.tagline}</p>

          <div className="meta">
            <span>📅 Start: {serie.first_air_date}</span>
            {serie.last_air_date && <span>📅 Last: {serie.last_air_date}</span>}
            {serie.episode_run_time?.length > 0 && (
              <span>⏱ {serie.episode_run_time[0]} min</span>
            )}
            <span>
              ⭐ {serie.vote_average.toFixed(1)} ({serie.vote_count} votes)
            </span>
            <span>
              🎬 {serie.genres.map((g: any) => g.name).join(", ")}
            </span>
            <span>📺 {serie.number_of_seasons} Seasons</span>
            <span>🎞 {serie.number_of_episodes} Episodes</span>
          </div>

          <p className="overview">{serie.overview}</p>

          <div className="production">
            <h2>Production</h2>
            <div className="companies">
              {serie.production_companies.map((company: any) => (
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

          {serie.homepage && (
            <a
              href={serie.homepage}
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
