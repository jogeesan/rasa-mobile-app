import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RecipeCategory, RecipeDetails, RecipeSummary } from './recipeTypes';

const apiKey = process.env.EXPO_PUBLIC_MEALDB_API_KEY;
const baseUrl = `https://www.themealdb.com/api/json/v1/${apiKey}`;

export const recipeApi = createApi({
  reducerPath: 'recipeApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ['Recipe', 'Category'],
  endpoints: (builder) => ({
    getCategories: builder.query<{ categories: RecipeCategory[] }, void>({
      query: () => '/categories.php',
      providesTags: ['Category'],
    }),
    getMealsByCategory: builder.query<{ meals: RecipeSummary[] }, string>({
      query: (category) => `/filter.php?c=${encodeURIComponent(category)}`,
      providesTags: (_result, _error, category) => [{ type: 'Recipe', id: category }],
    }),
    getRecipeById: builder.query<{ meals: RecipeDetails[] }, string>({
      query: (id) => `/lookup.php?i=${encodeURIComponent(id)}`,
      providesTags: (_result, _error, id) => [{ type: 'Recipe', id }],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetMealsByCategoryQuery,
  useGetRecipeByIdQuery,
} = recipeApi;
