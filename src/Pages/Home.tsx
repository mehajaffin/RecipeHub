import { useEffect, useState } from "react";
import {
  ChefHat,
  LoaderCircle,
  SlidersHorizontal,
  Search,
} from "lucide-react";

import SearchBar from "../Components/SearchBar";
import RecipeCard from "../Components/RecipeCard";

import {
  getInitialRecipes,
  getCategories,
  getAreas,
  searchRecipes,
  filterByCategory,
  filterByIngredient,
  filterByArea,
} from "../Services/MealApi";

import type { Meal, Category, Area } from "../Types/recipe";

function Home() {
  const [recipes, setRecipes] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [selectedArea, setSelectedArea] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 8;

  // Load initial data
  useEffect(() => {
    const loadHomeData = async () => {
      try {
        setLoading(true);
        setError("");

        const [recipeData, categoryData, areaData] =
          await Promise.all([
            getInitialRecipes(),
            getCategories(),
            getAreas(),
          ]);

        setRecipes(recipeData);
        setCategories(categoryData);
        setAreas(areaData);
      } catch (err) {
        console.error("Home Data Error:", err);
        setError("Unable to load recipes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  // Apply filters
  const applyFilters = async (
    query: string,
    category: string,
    ingredientName: string,
    area: string
  ) => {
    try {
      setLoading(true);
      setError("");
      setCurrentPage(1);

      const requests: Promise<Meal[]>[] = [];

      if (query.trim()) {
        requests.push(searchRecipes(query.trim()));
      }

      if (category) {
        requests.push(filterByCategory(category));
      }

      if (ingredientName.trim()) {
        requests.push(filterByIngredient(ingredientName.trim()));
      }

      if (area) {
        requests.push(filterByArea(area));
      }

      // No filters selected
      if (requests.length === 0) {
        const data = await getInitialRecipes();
        setRecipes(data);
        return;
      }

      // Fetch all selected filter results
      const results = await Promise.all(requests);

      // Find recipes matching all selected filters
      let filteredRecipes = results[0] || [];

      for (let i = 1; i < results.length; i++) {
        const matchingIds = new Set(
          results[i].map((meal) => meal.idMeal)
        );

        filteredRecipes = filteredRecipes.filter((meal) =>
          matchingIds.has(meal.idMeal)
        );
      }

      console.log("Active Filters:", {
        query,
        category,
        ingredientName,
        area,
      });

      console.log("Total Results:", filteredRecipes.length);

      // Display all matching recipes
      setRecipes(filteredRecipes);

    } catch (err) {
      console.error("Filter Error:", err);
      setError("Unable to filter recipes. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Search
  const handleSearch = () => {
    applyFilters(
      searchTerm,
      selectedCategory,
      ingredient,
      selectedArea
    );
  };

  // Category filter
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);

    applyFilters(
      searchTerm,
      category,
      ingredient,
      selectedArea
    );
  };

  // Cuisine filter
  const handleAreaChange = (area: string) => {
    setSelectedArea(area);

    applyFilters(
      searchTerm,
      selectedCategory,
      ingredient,
      area
    );
  };

  // Ingredient filter
  const handleIngredientSearch = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    applyFilters(
      searchTerm,
      selectedCategory,
      ingredient,
      selectedArea
    );
  };

  // Reset all filters
  const handleReset = async () => {
    setSearchTerm("");
    setSelectedCategory("");
    setIngredient("");
    setSelectedArea("");
    setCurrentPage(1);

    try {
      setLoading(true);
      setError("");

      const data = await getInitialRecipes();
      setRecipes(data);
    } catch (err) {
      console.error("Reset Error:", err);
      setError("Unable to load recipes. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Remove duplicate cuisine names
  const uniqueAreas = Array.from(
    new Map(
      areas.map((area) => [area.strArea, area])
    ).values()
  );

  // Pagination calculations
  const totalPages = Math.ceil(
    recipes.length / recipesPerPage
  );

  const startIndex = (currentPage - 1) * recipesPerPage;

  const paginatedRecipes = recipes.slice(
    startIndex,
    startIndex + recipesPerPage
  );

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="min-h-screen bg-orange-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">

          <div className="flex justify-center mb-5">
            <ChefHat size={55} className="text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Discover Delicious Recipes
          </h1>

          <p className="text-white text-lg mb-9">
            Find your favourite meals and explore new flavours.
          </p>

          <div className="flex justify-center">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onSearch={handleSearch}
              onClear={handleReset}
            />
          </div>

        </div>
      </section>

      {/* Main Section */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        <div className="mb-9">
          <h2 className="text-3xl font-bold text-gray-900">
            Explore Recipes
          </h2>

          <p className="text-gray-500 mt-2">
            Find something delicious to cook today.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-8">

          {/* Category Filter */}
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-orange-500" />

            <select
              value={selectedCategory}
              onChange={(e) =>
                handleCategoryChange(e.target.value)
              }
              className="bg-white border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="">All Categories</option>

              {categories.map((category) => (
                <option
                  key={category.idCategory}
                  value={category.strCategory}
                >
                  {category.strCategory}
                </option>
              ))}
            </select>
          </div>

          {/* Cuisine Filter */}
          <select
            value={selectedArea}
            onChange={(e) =>
              handleAreaChange(e.target.value)
            }
            className="bg-white border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="">All Cuisines</option>

            {uniqueAreas.map((area) => (
              <option
                key={area.strArea}
                value={area.strArea}
              >
                {area.strArea}
              </option>
            ))}
          </select>

          {/* Ingredient Filter */}
          <form
            onSubmit={handleIngredientSearch}
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 flex-1 max-w-md"
          >
            <Search size={20} className="text-gray-400" />

            <input
              type="text"
              value={ingredient}
              onChange={(e) => setIngredient(e.target.value)}
              placeholder="Search ingredient (e.g. Rice)"
              className="flex-1 min-w-0 outline-none py-2 text-gray-700"
            />

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Find
            </button>
          </form>

          {/* Reset */}
          <button
            onClick={handleReset}
            className="text-orange-600 font-semibold hover:text-orange-700"
          >
            Reset All
          </button>

        </div>

        {/* Recipe Results */}
        {loading ? (
          <div className="flex flex-col items-center py-20">
            <LoaderCircle
              size={45}
              className="animate-spin text-orange-500"
            />

            <p className="text-gray-500 mt-4">
              Loading delicious recipes...
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">{error}</p>

            <button
              onClick={handleReset}
              className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        ) : recipes.length === 0 ? (
          <div className="text-center py-20">
            <ChefHat
              size={50}
              className="mx-auto text-gray-300 mb-4"
            />

            <h3 className="text-xl font-bold text-gray-700">
              No recipes found
            </h3>

            <p className="text-gray-500 mt-2">
              Try another search or filter.
            </p>
          </div>
        ) : (
          <>
            <p className="text-gray-500 mb-6">
              Showing {startIndex + 1} -{" "}
              {Math.min(startIndex + recipesPerPage, recipes.length)}{" "}
              of {recipes.length} recipes
            </p>

            {/* Recipe Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
              {paginatedRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-2 mt-12">

                <button
                  onClick={() =>
                    setCurrentPage((prev) => prev - 1)
                  }
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg border border-orange-400 text-orange-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-orange-100"
                >
                  Previous
                </button>

                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-lg border ${
                      currentPage === page
                        ? "bg-orange-500 text-white border-orange-500"
                        : "border-orange-400 text-orange-600 hover:bg-orange-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage((prev) => prev + 1)
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg border border-orange-400 text-orange-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-orange-100"
                >
                  Next
                </button>

              </div>
            )}
          </>
        )}

      </main>
    </div>
  );
}

export default Home;
