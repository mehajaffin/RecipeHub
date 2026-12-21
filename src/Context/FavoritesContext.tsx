import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Meal } from "../Types/recipe";

interface FavoritesContextType {
  favorites: Meal[];
  addFavorite: (recipe: Meal) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<
  FavoritesContextType | undefined
>(undefined);

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({
  children,
}: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Meal[]>(() => {
    const savedFavorites = localStorage.getItem("favorites");

    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const addFavorite = (recipe: Meal) => {
    setFavorites((previous) => {
      const updated = [...previous, recipe];

      localStorage.setItem("favorites", JSON.stringify(updated));

      return updated;
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites((previous) => {
      const updated = previous.filter(
        (recipe) => recipe.idMeal !== id
      );

      localStorage.setItem("favorites", JSON.stringify(updated));

      return updated;
    });
  };

  const isFavorite = (id: string) => {
    return favorites.some((recipe) => recipe.idMeal === id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider"
    );
  }

  return context;
}
