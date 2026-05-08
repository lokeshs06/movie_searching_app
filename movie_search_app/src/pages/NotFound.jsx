import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="container mx-auto px-4 py-32 text-center">
      <Film className="w-24 h-24 text-slate-700 mx-auto mb-6" />
      <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-500 mb-4">
        404
      </h1>
      <h2 className="text-3xl font-bold text-slate-100 mb-4">Page Not Found</h2>
      <p className="text-slate-400 text-lg mb-8 max-w-md mx-auto">
        Oops! The movie you're looking for seems to have been misplaced in our archives.
      </p>
      <Link 
        to="/" 
        className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-lg text-slate-900 bg-amber-500 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
      >
        Return to Home
      </Link>
    </div>
  );
};

export default NotFound;
