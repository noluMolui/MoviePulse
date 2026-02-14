import { useEffect, useState } from "react";
import { getFavorites } from "./favoritesStorage";
import MovieCard from "../components/MovieCard";
import "./favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <div className="favorites-page">
      <h2 className="favorites-title">Your Favorites</h2>

      {favorites.length === 0 ? (
        <p className="empty-text">
          You haven't added any movies yet.
        </p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
