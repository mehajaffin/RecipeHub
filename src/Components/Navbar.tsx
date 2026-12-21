import { ChefHat, Heart, Home } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <ChefHat size={30} className="text-orange-500" />

          <span className="text-2xl font-bold text-gray-900">
            Recipe<span className="text-orange-500">Hub</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 hover:text-orange-500 font-medium"
          >
            <Home size={20} />
            <span>Discover Recipes</span>
          </Link>

          <Link
            to="/favorites"
            className="flex items-center gap-2 text-gray-600 hover:text-red-500 font-medium"
          >
            <Heart size={20} />
            <span>Favorites</span>
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
