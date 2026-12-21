
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ChefHat,
  LoaderCircle,
} from "lucide-react";

import { getRecipeDetails } from "../Services/MealApi";
import type { Meal } from "../Types/recipe";

function RecipeDetails() {
  const { id } = useParams<{ id: string }>();

  const [recipe, setRecipe] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch recipe details
  useEffect(() => {
    const fetchRecipe = async () => {
      if (!id) {
        setError("Recipe ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getRecipeDetails(id);

        if (!data) {
          setRecipe(null);
          setError("Recipe not found.");
          return;
        }

        setRecipe(data);
      } catch {
        setRecipe(null);
        setError("Unable to load recipe details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <LoaderCircle
          size={45}
          className="animate-spin text-orange-500"
        />

        <p className="mt-4 text-gray-500">
          Loading recipe details...
        </p>
      </div>
    );
  }

  // Error
  if (error || !recipe) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <ChefHat size={50} className="text-gray-300 mb-4" />

        <p className="text-red-500 text-lg text-center">
          {error || "Recipe not found."}
        </p>

        <Link
          to="/"
          className="mt-5 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // Get ingredients and measurements
  const ingredients = Array.from(
    { length: 20 },
    (_, index) => {
      const number = index + 1;

      return {
        name: recipe[`strIngredient${number}`]?.trim() || "",
        measure: recipe[`strMeasure${number}`]?.trim() || "",
      };
    }
  ).filter((item) => item.name);

  return (
    <div className="min-h-screen bg-orange-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-orange-600 font-semibold mb-8 hover:text-orange-700"
        >
          <ArrowLeft size={20} />
          Back to Recipes
        </Link>

        {/* Recipe Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm overflow-hidden">

          {/* Recipe Image */}
          <div>
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-full min-h-80 object-cover"
            />
          </div>

          {/* Recipe Details */}
          <div className="p-7 md:p-10">

            <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              {recipe.strCategory || "Recipe"}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
              {recipe.strMeal}
            </h1>

            <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-7">
              <span className="bg-gray-100 px-4 py-2 rounded-lg">
                Cuisine: {recipe.strArea || "Not specified"}
              </span>

              <span className="bg-gray-100 px-4 py-2 rounded-lg">
                Ingredients: {ingredients.length}
              </span>
            </div>

            {/* Ingredients Heading */}
            <div className="flex items-center gap-2 text-orange-500 mb-5">
              <ChefHat size={22} />

              <h2 className="text-xl font-bold text-gray-900">
                Ingredients
              </h2>
            </div>

            {/* Ingredients List */}
            {ingredients.length > 0 ? (
              <ul className="space-y-3">
                {ingredients.map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between gap-4 border-b border-gray-100 pb-2 text-gray-700"
                  >
                    <span>{item.name}</span>

                    <span className="font-medium text-gray-500 text-right">
                      {item.measure}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">
                Ingredients are not available.
              </p>
            )}

          </div>
        </div>

        {/* Cooking Instructions */}
        <section className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mt-10">

          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            Cooking Instructions
          </h2>

          <p className="text-gray-600 leading-8 whitespace-pre-line">
            {recipe.strInstructions || "Instructions are not available."}
          </p>

          {/* YouTube Video */}
          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold"
            >
              <span>▶</span>
              Watch Cooking Video
            </a>
          )}

        </section>
      </div>
    </div>
  );
}

export default RecipeDetails;
