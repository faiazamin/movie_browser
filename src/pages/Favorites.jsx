import "../css/Favorites.css";
import { useState } from "react";
import MovieCard from "../components/MovieCard";

function Favorites() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="favorites">
      <h1>Favorites Page</h1>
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

export default Favorites;
