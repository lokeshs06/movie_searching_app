const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'df6d6708';
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query, type = '', page = 1) => {
  if (!query) return { Search: [], totalResults: '0', Response: 'False', Error: 'No query' };

  let url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;
  if (type && type !== 'all') {
    url += `&type=${encodeURIComponent(type)}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw new Error('Failed to fetch movies');
  }
};

export const getMovieDetails = async (id) => {
  if (!id) return null;

  const url = `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(id)}&plot=full`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw new Error('Failed to fetch movie details');
  }
};
