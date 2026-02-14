import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchTrendingMovies, searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard"; 
import "./Home.css";


function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const location = useLocation();
  const navigate = useNavigate();

  const searchQuery = new URLSearchParams(location.search).get("search");

  useEffect(() => {
    setMovies([]);
    setPage(1);
    loadMovies(1, true);
  }, [location.search]);

  const loadMovies = async (pageToLoad, reset = false) => {
    let data;

    if (searchQuery) {
      data = await searchMovies(searchQuery, pageToLoad);
    } else {
      data = await fetchTrendingMovies(pageToLoad);
    }

    setMovies((prev) =>
      reset ? data.results : [...prev, ...data.results]
    );

    setTotalPages(data.total_pages);
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadMovies(nextPage);
    }
  };

  return (
    <div className="home">
      {/* PAGE TITLE */}
      <h2 className="section-title">
        {searchQuery ? `Results for "${searchQuery}"` : "Trending Movies"}
      </h2>

      {/* MOVIE GRID */}
     <div className="movie-grid">
 {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => navigate(`/movie/${movie.id}`)}
          />
        ))}
      </div>

      {/* LOAD MORE */}
      {page < totalPages && (
        <button className="load-more" onClick={handleLoadMore}>
          Load More
        </button>
      )}
    </div>
  );
}

export default Home;
