const TMDB_API_KEY = process.env.TMDB_API_KEY_V4;

export async function fetchTMDBData({
  type = "movie",
  page = "1",
  country = "",
  genre = "",
  year = ""
}) {
  const url = type === "movie"
    ? `https://api.themoviedb.org/3/discover/movie?language=en-US&page=${page}&with_origin_country=${country}&primary_release_year=${year}&with_genres=${genre}`
    : `https://api.themoviedb.org/3/discover/tv?language=en-US&page=${page}&with_origin_country=${country}&first_air_date_year=${year}&with_genres=${genre}`;

  try {
    const response = await fetch(url, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${TMDB_API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching TMDB data:', error);
    throw error;
  }
}