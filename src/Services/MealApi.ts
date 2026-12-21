import axios from "axios";

import type {
  Meal,
  MealResponse,
  Category,
  CategoryResponse,
  Area,
  AreaResponse,
} from "../Types/recipe";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Get initial 5 recipes
export const getInitialRecipes = async (): Promise<Meal[]> => {
  const response = await axios.get<MealResponse>(
    `${BASE_URL}/search.php?s=chicken`
  );

  return (response.data.meals || []).slice(0, 5);
};

// Search recipes by name
export const searchRecipes = async (
  query: string
): Promise<Meal[]> => {
  const response = await axios.get<MealResponse>(
    `${BASE_URL}/search.php?s=${encodeURIComponent(query)}`
  );

  return response.data.meals || [];
};

// Get recipe details by ID
export const getRecipeDetails = async (
  id: string
): Promise<Meal | null> => {
  const response = await axios.get<MealResponse>(
    `${BASE_URL}/lookup.php?i=${id}`
  );

  return response.data.meals?.[0] || null;
};

// Get all categories
export const getCategories = async (): Promise<Category[]> => {
  const response = await axios.get<CategoryResponse>(
    `${BASE_URL}/categories.php`
  );

  return response.data.categories || [];
};

// Filter recipes by category
export const filterByCategory = async (
  category: string
): Promise<Meal[]> => {
  const response = await axios.get<MealResponse>(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category.trim())}`
  );

  return response.data.meals || [];
};

// Filter recipes by ingredient
export const filterByIngredient = async (
  ingredient: string
): Promise<Meal[]> => {
  const response = await axios.get<MealResponse>(
    `${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient.trim())}`
  );

  return response.data.meals || [];
};

// Filter recipes by cuisine / area
export const filterByArea = async (
  area: string
): Promise<Meal[]> => {
  const response = await axios.get<MealResponse>(
    `${BASE_URL}/filter.php?a=${encodeURIComponent(area.trim())}`
  );

  console.log("Selected Area:", area);
  console.log("API Response:", response.data);

  return response.data.meals || [];
};

// Get all cuisine / area names
export const getAreas = async (): Promise<Area[]> => {
  const response = await axios.get<AreaResponse>(
    `${BASE_URL}/list.php?a=list`
  );

  return response.data.meals || [];
};