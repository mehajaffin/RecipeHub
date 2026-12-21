
import { Clock, MapPin, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

import type { Meal } from "../Types/recipe";
import { useFavorites } from "../Context/FavoritesContext";

interface RecipeCardProps {
  recipe: Meal;
}

function RecipeCard({ recipe }: RecipeCardProps) {
  const navigate = useNavigate();

  const { addFavorite, removeFavorite, isFavorite } =
    useFavorites();

  const favorite = isFavorite(recipe.idMeal);

  const handleFavorite = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();

    if (favorite) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div
      onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="relative overflow-hidden">

        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          {recipe.strCategory || "Recipe"}
        </span>

        <button
          onClick={handleFavorite}
          aria-label={
            favorite ? "Remove from favorites" : "Add to favorites"
          }
          className="absolute top-4 right-4 bg-white p-2.5 rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            size={21}
            className={
              favorite
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }
          />
        </button>

      </div>

      <div className="p-5">

        <h3 className="text-lg font-bold text-gray-900 mb-3">
          {recipe.strMeal}
        </h3>

        <div className="flex items-center justify-between text-sm text-gray-500">

          <span className="flex items-center gap-1">
            <MapPin size={16} />
            {recipe.strArea || "Cuisine details in recipe"}
          </span>

          <span className="flex items-center gap-1 text-orange-500 font-medium">
            <Clock size={16} />
            View Recipe
          </span>

        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
