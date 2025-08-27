const API_KEY = "9fab8b2b5f9560a168154cc488308600";

const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

export const getMovies = async (query) => {
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}