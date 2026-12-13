import { describe, expect, it } from '@jest/globals';
import { getRecipePresentation, RecipeSummary } from '../features/recipes/recipeTypes';

const cachedRecipe: RecipeSummary = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://example.com/recipe.jpg',
};

describe('offline recipe presentation', () => {
  it('shows the cached list when there is no remote response', () => {
    expect(getRecipePresentation(undefined, [cachedRecipe])).toEqual([cachedRecipe]);
  });

  it('keeps an intentionally empty remote result empty', () => {
    expect(getRecipePresentation([], [cachedRecipe])).toEqual([]);
  });
});
