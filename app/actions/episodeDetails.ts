"use server";

export default async function episodesDetails(
    id: number,
    season: number,
) { 
    const url = `https://api.themoviedb.org/3/tv/${id}/season/${season}?language=en-US`;

    const options = {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZGZiMTkwZDFiYjk5MGJiZDg1NmY2ZDkzNDA1MDBiMSIsIm5iZiI6MTcyOTM4MTA4OC41MjQsInN1YiI6IjY3MTQ0MmUwZDViNzkyNmU5NDZmZWRmMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mUeiqp0OF-x7xlcNryVnWT5IWWCM_e8NVWLy0bPOnEM`, // 🔑 besser über ENV
        },
    };

    try {
        const res = await fetch(url, options);

        if (!res.ok) {
            console.error("Fehler beim Laden:", res.status, res.statusText);
            return null;
        }

        const data = await res.json();
        return data;
    } catch (err) {
        console.error("Fetch Error:", err);
        return null;
    }
}
