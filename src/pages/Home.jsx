import MovieCard from "../components/MovieCard";
import { useEffect, useState } from "react";
import "../css/Home.css";
import { getMovies, getPopularMovies } from "../services/api";

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPopularMovies = async () => {
      if(loading) return;
      setLoading(true);
      setError(false);
      try {
        const response = await getPopularMovies();
        setMovies(response.results);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    if(loading) return;
    setLoading(true);
    setError(false);
    try {
      const response = await getMovies(query);
      setMovies(response.results);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form className="search-form"
        onSubmit={handleSearch }>
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          onChange={(e) => setQuery(e.target.value)}
          value={query}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && (
        <p className="error-message">
          Something went wrong. Please try again later.
        </p>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
