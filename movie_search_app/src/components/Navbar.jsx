import { Link } from 'react-router-dom';
import { Film, Heart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-slate-800 border-b border-slate-700 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-amber-400 hover:text-amber-300 transition-colors">
          <Film className="w-8 h-8" />
          <span>CineSearch</span>
        </Link>
        <div className="flex gap-4">
          <Link to="/favorites" className="flex items-center gap-2 text-slate-300 hover:text-rose-400 transition-colors font-medium">
            <Heart className="w-5 h-5" />
            <span className="hidden sm:inline">Favorites</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
