import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { HomeCache, RecipeSummary } from '../recipes/recipeTypes';

interface LocalDataState {
  favourites: RecipeSummary[];
  homeCache: HomeCache | null;
  hydrated: boolean;
}

const initialState: LocalDataState = {
  favourites: [],
  homeCache: null,
  hydrated: false,
};

const localDataSlice = createSlice({
  name: 'localData',
  initialState,
  reducers: {
    restoreLocalData(state, action: PayloadAction<{ favourites: RecipeSummary[]; homeCache: HomeCache | null }>) {
      state.favourites = action.payload.favourites;
      state.homeCache = action.payload.homeCache;
      state.hydrated = true;
    },
    toggleFavourite(state, action: PayloadAction<RecipeSummary>) {
      const recipe = action.payload;
      const existingIndex = state.favourites.findIndex((item) => item.idMeal === recipe.idMeal);
      if (existingIndex >= 0) {
        state.favourites.splice(existingIndex, 1);
      } else {
        state.favourites.unshift(recipe);
      }
    },
    setHomeCache(state, action: PayloadAction<HomeCache>) {
      state.homeCache = action.payload;
    },
    removeFavourite(state, action: PayloadAction<string>) {
      state.favourites = state.favourites.filter((item) => item.idMeal !== action.payload);
    },
  },
});

export const { restoreLocalData, toggleFavourite, setHomeCache, removeFavourite } = localDataSlice.actions;
export const localDataReducer = localDataSlice.reducer;
