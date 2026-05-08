import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import { Film } from 'lucide-react';

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const initialQuery = searchParams.get('q') || '';
  const initialType = searchParams.get('type') || 'all';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovies = async (query, type, page) => {
    if (!query) {
      setMovies([]);
      setTotalResults(0);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const data = await searchMovies(query, type, page);
      
      if (data.Response === 'True') {
        setMovies(data.Search);
        setTotalResults(parseInt(data.totalResults, 10));
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again later.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      fetchMovies(initialQuery, initialType, initialPage);
    }
  }, [initialQuery, initialType, initialPage]);

  const handleSearch = (query, type) => {
    setSearchParams({ q: query, type: type, page: '1' });
  };

  const handlePageChange = (newPage) => {
    setSearchParams({ q: initialQuery, type: initialType, page: newPage.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 mb-4">
          Discover Your Next Favorite
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
          Search through millions of movies, series, and episodes to find exactly what you're looking for.
        </p>
        <SearchBar onSearch={handleSearch} initialQuery={initialQuery} initialType={initialType} />
      </div>

      {loading && <LoadingSpinner />}

      {error && !loading && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 max-w-2xl mx-auto text-center">
          <p className="text-red-400 font-medium text-lg">{error}</p>
        </div>
      )}

      {!loading && !error && movies.length === 0 && initialQuery && (
        <div className="text-center py-20">
          <Film className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-300">No results found</h2>
          <p className="text-slate-500 mt-2">Try adjusting your search query or filters.</p>
        </div>
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-100">
              Search Results
            </h2>
            <span className="text-slate-400 bg-slate-800 px-3 py-1 rounded-full text-sm font-medium border border-slate-700">
              {totalResults} found
            </span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>

          <Pagination 
            currentPage={initialPage} 
            totalResults={totalResults} 
            onPageChange={handlePageChange} 
          />
        </>
      )}
    </div>
  );
};

export default Home;
