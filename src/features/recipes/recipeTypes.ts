export interface RecipeCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface RecipeSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strYoutube?: string;
  [key: string]: string | undefined;
}

export interface RecipeDetails extends RecipeSummary {
  strInstructions: string;
}

export interface HomeCache {
  category: string;
  meals: RecipeSummary[];
  savedAt: number;
}

export function readIngredients(recipe: RecipeDetails): { ingredient: string; measure: string }[] {
  return Array.from({ length: 20 }, (_, index) => {
    const suffix = index + 1;
    return {
      ingredient: recipe[`strIngredient${suffix}`]?.trim() ?? '',
      measure: recipe[`strMeasure${suffix}`]?.trim() ?? '',
    };
  }).filter(({ ingredient }) => ingredient.length > 0);
}

export function getRecipePresentation(meals: RecipeSummary[] | undefined, cached: RecipeSummary[]): RecipeSummary[] {
  return meals ?? cached;
}
