import axios from "axios";

const API_KEY = process.env.REACT_APP_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";


if (!API_KEY) {
  console.error("❌ Missing API key. Check your .env file and restart server.");
}

export const fetchTrendingMovies = async (page = 1) => {
  const response = await axios.get(`${BASE_URL}/trending/movie/week`, {
    params: {
      api_key: API_KEY,
      page,
    },
  });

  return response.data;
};


export const searchMovies = async (query, page = 1) => {
  const response = await axios.get(`${BASE_URL}/search/movie`, {
    params: {
      api_key: API_KEY,
      query,
      page,
    },
  });

  return response.data;
};

export const fetchMovieDetails = async (movieId) => {
  const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
};

export const fetchMovieTrailer = async (movieId) => {
  const response = await axios.get(`${BASE_URL}/movie/${movieId}/videos`, {
    params: {
      api_key: API_KEY,
    },
  });

  const trailer = response.data.results.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  );

  return trailer ? trailer.key : null;
};
