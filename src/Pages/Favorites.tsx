
import { Heart, ChefHat, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import RecipeCard from "../Components/RecipeCard";
import { useFavorites } from "../Context/FavoritesContext";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-orange-50 px-6 py-12">

      <div className="max-w-7xl mx-auto">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-orange-600 font-semibold mb-8 hover:text-orange-700"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <Heart size={32} className="text-red-500 fill-red-500" />

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Favorites
            </h1>

            <p className="text-gray-500 mt-1">
              Your saved favourite recipes.
            </p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">

            <ChefHat
              size={55}
              className="mx-auto text-gray-300 mb-5"
            />

            <h2 className="text-xl font-bold text-gray-800">
              No Favorites Yet!
            </h2>

            <p className="text-gray-500 mt-2">
              Start adding your favourite recipes.
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Explore Recipes
            </Link>

          </div>
        ) : (
          <>
            <p className="text-gray-500 mb-6">
              You have saved {favorites.length} recipes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

              {favorites.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                />
              ))}

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Favorites;

