"use server";

export async function fetchSearchResults(userInput: string, page: number) {
    if (!userInput.trim()) return [];

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(userInput)}&include_adult=false&language=en-US&page=${page}&api_key=1b793e927f6275d98b7f0841d2946477`
        );

        if (!response.ok) {
            throw new Error(`Fehler: ${response.status}`);
        }

        const data = await response.json();
        return data.results.map((item: any) => ({
            title: item.name || item.title,
            poster_path: item.poster_path,
            vote_average: item.vote_average,
            genre: item.genre_ids,
            release_date: item.first_air_date || item.release_date,
            media_type: item.media_type,
            id: item.id,
            overview : item.overview,
            genre_ids : item.genre_ids
        }));
    } catch (error) {
        console.error("Fehler beim Abrufen der Daten:", error);
        return [];
    }
}