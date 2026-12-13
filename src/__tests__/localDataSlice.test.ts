import { describe, expect, it } from '@jest/globals';
import { localDataReducer, toggleFavourite } from '../features/favourites/localDataSlice';
import { RecipeSummary } from '../features/recipes/recipeTypes';

const recipe: RecipeSummary = {
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://example.com/recipe.jpg',
};

describe('favourites reducer', () => {
  it('adds a recipe once and removes it on the next toggle', () => {
    const initial = localDataReducer(undefined, { type: 'test/init' });
    const saved = localDataReducer(initial, toggleFavourite(recipe));
    expect(saved.favourites).toEqual([recipe]);

    const removed = localDataReducer(saved, toggleFavourite(recipe));
    expect(removed.favourites).toEqual([]);
  });
});
