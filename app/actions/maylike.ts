"use server"

export async function others(id: string | number, type : string) {

    let url : string 
    if (type ==="movie"){
        url = `https://api.themoviedb.org/3/movie/${id}/recommendations?language=en-US&page=1`;
    } else {
        url = `https://api.themoviedb.org/3/tv/${id}/recommendations?language=en-US&page=1`;
    }
    
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZGZiMTkwZDFiYjk5MGJiZDg1NmY2ZDkzNDA1MDBiMSIsIm5iZiI6MTcyOTM4MTA4OC41MjQsInN1YiI6IjY3MTQ0MmUwZDViNzkyNmU5NDZmZWRmMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mUeiqp0OF-x7xlcNryVnWT5IWWCM_e8NVWLy0bPOnEM'
        }
    };
    try {
        const res = await fetch(url, options);
        const response = await res.json();
        return response.results;
    } catch (error) {
        console.log(error);
        return [];
    }
}
