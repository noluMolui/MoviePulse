import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieDetails, fetchMovieTrailer } from "../services/api";

function MovieDetail() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const details = await fetchMovieDetails(id);
        const trailerKey = await fetchMovieTrailer(id);

        setMovie(details);
        setTrailer(trailerKey);
      } catch (err) {
        console.error("Failed to load movie:", err);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-gray-900 min-h-screen flex items-center justify-center text-white">
        Loading movie...
      </div>
    );
  }

  if (!movie) return null;

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      {/* HERO BACKDROP */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent" />

        {/* HERO CONTENT */}
        <div className="absolute bottom-10 left-10 max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>

          <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
            <span className="bg-yellow-500 text-black px-2 py-1 rounded font-semibold">
              ⭐ {movie.vote_average.toFixed(1)}
            </span>
            <span>{movie.release_date}</span>
            <span>{movie.runtime} min</span>
          </div>

          {/* GENRES */}
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="border border-gray-400 px-3 py-1 rounded-full text-sm"
              >
                {genre.name}
              </span>
            ))}
          </div>

          {/* TRAILER BUTTON */}
          {trailer && (
            <button
              onClick={() => setShowTrailer(true)}
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition"
            >
              ▶ Play Trailer
            </button>
          )}
        </div>
      </div>

      {/* DETAILS SECTION */}
      <div className="px-10 py-10 grid md:grid-cols-3 gap-10">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="rounded-xl shadow-lg"
        />

        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4">Overview</h2>
          <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
        </div>
      </div>

      {/* TRAILER MODAL */}
      {showTrailer && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative w-[90%] md:w-[800px]">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-10 right-0 text-white text-xl"
            >
              ✕
            </button>

            <iframe
              width="100%"
              height="450"
              src={`https://www.youtube.com/embed/${trailer}`}
              title="Trailer"
              allowFullScreen
              className="rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetail;
