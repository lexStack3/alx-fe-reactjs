import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useRecipeStore = create(
  persist(
    (set) => ({
      recipes: [],
      searchTerm: "",
      setSearchTerm: (term) => set({ searchTerm: term }),
      filteredRecipes: [],
      setFilteredRecipes: () =>
        set((state) => ({
          filteredRecipes: state.recipes.filter((recipe) =>
            recipe.title.toLowerCase().includes(state.searchTerm.toLowerCase()),
          ),
        })),
      addRecipe: (newRecipe) => {
        set((state) => ({ recipes: [...state.recipes, newRecipe] }));
      },
      deleteRecipe: (id) =>
        set((state) => ({
          recipes: state.recipes.filter((recipe) => recipe.id !== id),
        })),
      updateRecipe: (id, update) => {
        set((state) => ({
          recipes: state.recipes.map((recipe) =>
            recipe.id === id ? { ...recipe, ...update } : recipe,
          ),
        }));
      },
      setRecipes: (recipes) => set({ recipes }),
    }),
    {
      name: "recipe-storage",
    },
  ),
);
