import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, Star, Clock, Calendar, Heart } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getMovieDetails(id);
        if (data.Response === 'True') {
          setMovie(data);
          
          // Check if favorite
          const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
          setIsFavorite(favorites.some(fav => fav.imdbID === id));
        } else {
          setError(data.Error);
        }
      } catch (err) {
        setError('Failed to fetch movie details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      const newFavorites = favorites.filter(fav => fav.imdbID !== id);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      setIsFavorite(false);
    } else {
      favorites.push(movie);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-4">{error}</h2>
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> Go Back
        </button>
      </div>
    );
  }

  if (!movie) return null;

  const posterSrc = movie.Poster === 'N/A' ? 'https://via.placeholder.com/600x900?text=No+Poster+Available' : movie.Poster.replace('SX300', 'SX1000'); // Attempt to get a larger poster

  return (
    <div className="container mx-auto px-4 py-8">
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 font-medium mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Results
      </button>

      <div className="flex flex-col md:flex-row gap-10 bg-slate-800 p-6 md:p-10 rounded-2xl border border-slate-700 shadow-xl">
        {/* Poster */}
        <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
          <img 
            src={posterSrc} 
            alt={movie.Title} 
            className="w-full h-auto rounded-xl shadow-2xl border border-slate-700 object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex-1">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl md:text-5xl font-bold text-slate-100">{movie.Title}</h1>
            <button 
              onClick={toggleFavorite}
              className={`p-3 rounded-full border transition-all ${isFavorite ? 'bg-rose-500/20 border-rose-500/50 text-rose-500 hover:bg-rose-500/30' : 'bg-slate-700/50 border-slate-600 text-slate-400 hover:bg-slate-700 hover:text-rose-400'}`}
              title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            >
              <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-slate-300 text-sm md:text-base font-medium mb-6">
            <div className="flex items-center gap-1 bg-slate-900 px-3 py-1.5 rounded-md border border-slate-700">
              <Calendar className="w-4 h-4 text-amber-500" />
              {movie.Year}
            </div>
            <div className="flex items-center gap-1 bg-slate-900 px-3 py-1.5 rounded-md border border-slate-700">
              <Clock className="w-4 h-4 text-amber-500" />
              {movie.Runtime}
            </div>
            <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-3 py-1.5 rounded-md border border-amber-500/30">
              <Star className="w-4 h-4" />
              {movie.imdbRating} / 10
            </div>
            <div className="bg-slate-900 px-3 py-1.5 rounded-md border border-slate-700 uppercase tracking-wider text-xs">
              {movie.Type}
            </div>
            <div className="bg-slate-900 px-3 py-1.5 rounded-md border border-slate-700">
              {movie.Rated}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-100 mb-2">Genre</h3>
            <div className="flex flex-wrap gap-2">
              {movie.Genre.split(', ').map((genre, idx) => (
                <span key={idx} className="bg-slate-700 text-slate-200 px-3 py-1 rounded-full text-sm font-medium">
                  {genre}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-slate-100 mb-3 border-b border-slate-700 pb-2">Plot</h3>
            <p className="text-slate-300 leading-relaxed text-lg">{movie.Plot}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Director</h3>
              <p className="text-slate-100 font-medium">{movie.Director}</p>
            </div>
            <div>
              <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Writer</h3>
              <p className="text-slate-100 font-medium">{movie.Writer}</p>
            </div>
            <div className="sm:col-span-2">
              <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Cast</h3>
              <p className="text-slate-100 font-medium">{movie.Actors}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
