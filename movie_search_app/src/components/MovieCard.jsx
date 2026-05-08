import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const { Title, Year, imdbID, Poster, Type } = movie;

  const posterSrc = Poster === 'N/A' ? 'https://via.placeholder.com/300x450?text=No+Poster+Available' : Poster;

  return (
    <Link to={`/movie/${imdbID}`} className="group flex flex-col bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-amber-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-amber-500/20">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
        <img 
          src={posterSrc} 
          alt={Title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-amber-400 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">
          {Type}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow justify-between">
        <h3 className="text-lg font-bold text-slate-100 line-clamp-2 leading-tight group-hover:text-amber-400 transition-colors">{Title}</h3>
        <p className="text-slate-400 mt-2 font-medium">{Year}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
