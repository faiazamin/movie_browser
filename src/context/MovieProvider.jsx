import { createContext, useContext, useState, useEffect, use } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export function MovieProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const storedFavorites = localStorage.getItem("favorites");
        if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
        }
    }, []);
    
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);
    
    const addFavorite = (movie) => {
        setFavorites((prev) => {
        if (!prev.find((m) => m.id === movie.id)) {
            return [...prev, movie];
        }
        return prev;
        });
    };
    
    const removeFavorite = (movieId) => {
        setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
    };

    const isFavorite = (movieId) => {
        return favorites.some((movie) => movie.id === movieId);
    };
    
    return (
        <MovieContext.Provider
        value={{ favorites, addFavorite, removeFavorite, isFavorite }}
        >
        {children}
        </MovieContext.Provider>
    );
    }