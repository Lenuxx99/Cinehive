const next = require('next')
require('dotenv').config()
const { createServer } = require('http')
const url = require('url')

const port = process.env.PORT || 3000
const dev = process.env.NODE_ENV !== 'production'
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true)
    const { pathname } = parsedUrl

    if (pathname.startsWith('/api/movie/')) {
      // const cleanPath = pathname.replace(/\/+$/, "");
      const movieId = pathname.split('/').pop();
      const tmdbUrl = `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`

      try {
        const r = await fetch(tmdbUrl, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          }
        })
        const data = await r.json()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(data))
      } catch (err) {
        res.statusCode = 500
        res.end(JSON.stringify({ error: 'Movie API Error', details: err.message }))
      }
      return
    }

    if (pathname.startsWith('/api/serie/')) {
      const serieId = pathname.split('/').pop();
      const tmdbUrl = `https://api.themoviedb.org/3/tv/${serieId}?language=en-US`

      try {
        const r = await fetch(tmdbUrl, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          }
        })
        const data = await r.json()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(data))
      } catch (err) {
        res.statusCode = 500
        res.end(JSON.stringify({ error: 'Serie API Error', details: err.message }))
      }
      return
    }

    if (pathname.startsWith('/api/trending')) {
      const tmdbUrl = "https://api.themoviedb.org/3/trending/all/week?language=en-US"

      try {
        const r = await fetch(tmdbUrl, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        })
        const data = await r.json()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(data))
      } catch (err) {
        res.statusCode = 500
        res.end(JSON.stringify({ error: 'Trending API Error', details: err.message }))
      }
      return
    }

    if (pathname.startsWith('/api/allgenres')) {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
        },
      };
      try {
        const [movieRes, tvRes] = await Promise.all([
          fetch("https://api.themoviedb.org/3/genre/movie/list?language=en", options),
          fetch("https://api.themoviedb.org/3/genre/tv/list?language=en", options),
        ]);

        const [movieData, tvData] = await Promise.all([
          movieRes.json(),
          tvRes.json(),
        ]);

        const genres = [
          ...new Map(
            [...movieData.genres, ...tvData.genres].map((g) => [g.id, g])
          ).values(),
        ];
        res.setHeader('Content-Type', 'application/json')
        console.log(JSON.stringify(genres))
        res.end(JSON.stringify(genres))
      } catch (err) {
        res.statusCode = 500
        res.end(JSON.stringify({ error: 'Trending API Error', details: err.message }))
      }
      return
    }

    if (pathname.startsWith("/api/discover")) {
      const { query } = parsedUrl; 
      const { type = "movie", page = 1, country = "", year = "", genres = "", sort_by = "vote_count.desc" } = query;

      const today = new Date().toISOString().split("T")[0];

      const tmdbUrl =
        type === "movie"
          ? `https://api.themoviedb.org/3/discover/movie?language=en-US&page=${page}&with_origin_country=${country}&primary_release_year=${year}&with_genres=${genres}&sort_by=${sort_by}&primary_release_date.lte=${today}`
          : `https://api.themoviedb.org/3/discover/tv?language=en-US&page=${page}&with_origin_country=${country}&first_air_date_year=${year}&with_genres=${genres}&sort_by=${sort_by}&first_air_date.lte=${today}`;

      try {
        const r = await fetch(tmdbUrl, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        });
        const data = await r.json();
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "Discover API Error", details: err.message }));
      }
      return;
    }
    if (pathname.startsWith("/api/episodeDetails")) {
      const { query } = parsedUrl;
      const { id = "", season = "" } = query;

      const url = `https://api.themoviedb.org/3/tv/${id}/season/${season}?language=en-US`;

      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
        },
      };

      try {
        const response = await fetch(url, options);

        const data = await response.json();
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "episodeslist API Error", details: err.message }));
      }
      return;
    }
    if (pathname.startsWith("/api/fetchgenre")) {
      const { query } = parsedUrl;
      const { type = "" } = query;

      try {
        let url;
        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        };

        if (type === "Movies") {
          url = "https://api.themoviedb.org/3/genre/movie/list?language=en";
          const response = await fetch(url, options);
          const data = await response.json();
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(data.genres));
        } else if (type === "all") {
          const [movieRes, tvRes] = await Promise.all([
            fetch("https://api.themoviedb.org/3/genre/movie/list?language=en", options),
            fetch("https://api.themoviedb.org/3/genre/tv/list?language=en", options),
          ]);

          const [movieData, tvData] = await Promise.all([
            movieRes.json(),
            tvRes.json(),
          ]);

          const merged = [
            ...new Map([...movieData.genres, ...tvData.genres].map((g) => [g.id, g])).values(),
          ];

          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(merged));
        } else {
          url = "https://api.themoviedb.org/3/genre/tv/list?language=en";
          const response = await fetch(url, options);
          const data = await response.json();
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(data.genres));
        }
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "episodeslist API Error", details: err.message }));
      }
      return;
    }
    if (pathname.startsWith("/api/maylike")) {
      const { query } = parsedUrl;
      const { id = "", type = "" } = query;

      let url
      if (type === "movie") {
        url = `https://api.themoviedb.org/3/movie/${id}/recommendations?language=en-US&page=1`;
      } else {
        url = `https://api.themoviedb.org/3/tv/${id}/recommendations?language=en-US&page=1`;
      }

      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${process.env.TMDB_API_KEY}`
        }
      };
      try {
        const response = await fetch(url, options);

        const data = await response.json();
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data.results));
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "episodeslist API Error", details: err.message }));
      }
      return;
    }
    if (pathname.startsWith("/api/search")) {
      const { query } = parsedUrl;
      const { userinput = "", page = "1" } = query;

      if (!userinput.trim()) {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify([]));
        return;
      }

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(
            userinput
          )}&include_adult=false&language=en-US&page=${page}&api_key=${process.env.TMDB_API_KEY_V1}`
        );

        if (!response.ok) {
          throw new Error(`Fehler: ${response.status}`);
        }

        const data = await response.json();

        const results = data.results.map((item) => ({
          title: item.name || item.title,
          poster_path: item.poster_path,
          vote_average: item.vote_average,
          genre: item.genre_ids,
          release_date: item.first_air_date || item.release_date,
          media_type: item.media_type,
          id: item.id,
          overview: item.overview,
          genre_ids: item.genre_ids,
        }));

        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({
          results,               
          totalPages: data.total_pages,
        }));
      } catch (error) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            error: "search API Error",
            details: error.message,
          })
        );
      }
      return;
    }

    // Alles andere an Next.js
    handle(req, res, parsedUrl)
  }).listen(port, (err) => {
    if (err) throw err
    console.log(`Ready on http://localhost:${port}`)
  })
})
