"use server";

export async function getGenres(type: string) {
    try {
        let url: string;
        const options = {
            method: "GET",
            headers: {
                accept: "application/json",
                Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZGZiMTkwZDFiYjk5MGJiZDg1NmY2ZDkzNDA1MDBiMSIsIm5iZiI6MTcyOTM4MTA4OC41MjQsInN1YiI6IjY3MTQ0MmUwZDViNzkyNmU5NDZmZWRmMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mUeiqp0OF-x7xlcNryVnWT5IWWCM_e8NVWLy0bPOnEM`,
            },
        };

        if (type === "Movies") {
            url = "https://api.themoviedb.org/3/genre/movie/list?language=en";
            const res = await fetch(url, options);
            const data = await res.json();
            return data.genres;
        } else if (type === "all") {
            const [movieRes, tvRes] = await Promise.all([
                fetch("https://api.themoviedb.org/3/genre/movie/list?language=en", options),
                fetch("https://api.themoviedb.org/3/genre/tv/list?language=en", options),
            ]);

            const [movieData, tvData] = await Promise.all([
                movieRes.json(),
                tvRes.json(),
            ]);

            // beide Listen zusammenführen
            return [
                ...new Map(
                    [...movieData.genres, ...tvData.genres].map((g) => [g.id, g])
                ).values(),
            ];
        } else {
            url = "https://api.themoviedb.org/3/genre/tv/list?language=en";
            const res = await fetch(url, options);
            const data = await res.json();
            return data.genres;
        }
    } catch (error) {
        console.error("Fehler beim Laden der Genres:", error);
        return [{ name: "Fehler beim Laden" }];
    }
}
