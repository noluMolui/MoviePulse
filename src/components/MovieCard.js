import { useEffect, useState } from "react";
import "./MovieCard.css";
import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from "../Pages/favoritesStorage";

function MovieCard({ movie, onClick }) {
  const [favorite, setFavorite] = useState(false);

  // Check if this movie is already in favorites
  useEffect(() => {
    setFavorite(isFavorite(movie.id));
  }, [movie.id]);

  // Toggle favorite without triggering card click
  const handleFavoriteClick = (e) => {
    e.stopPropagation();

    if (favorite) {
      removeFavorite(movie.id);
      setFavorite(false);
    } else {
      addFavorite(movie);
      setFavorite(true);
    }
  };

  // Navigate to movie details
  const handleCardClick = () => {
    if (onClick) onClick(movie.id);
  };

  return (
    <div className="movie-card" onClick={handleCardClick}>
      <div className="poster-wrapper">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Image"
          }
          alt={movie.title}
          className="movie-poster"
        />

        {/* Favorite Button */}
        <button
          type="button"
          className={`favorite-btn ${favorite ? "active" : ""}`}
          onClick={handleFavoriteClick}
        >
          ★
        </button>
      </div>

      {/* Movie Info */}
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>

        <p className="movie-rating">
          ⭐{" "}
          {movie.vote_average !== undefined && movie.vote_average !== null
            ? movie.vote_average.toFixed(1)
            : "N/A"}
        </p>
      </div>
    </div>
  );
}

export default MovieCard;
