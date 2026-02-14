const STORAGE_KEY = "movie_favorites";

export const getFavorites = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const saveFavorites = (favorites) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  window.dispatchEvent(new Event("favoritesUpdated"));
};

export const addFavorite = (movie) => {
  const favorites = getFavorites();
  if (!favorites.find((m) => m.id === movie.id)) {
    saveFavorites([...favorites, movie]);
  }
};

export const removeFavorite = (id) => {
  const favorites = getFavorites();
  saveFavorites(favorites.filter((m) => m.id !== id));
};

export const isFavorite = (id) => {
  return getFavorites().some((m) => m.id === id);
};

