import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, RootState } from '../../app/store';
import { HomeCache, RecipeSummary } from '../recipes/recipeTypes';
import { restoreLocalData, setHomeCache, toggleFavourite } from './localDataSlice';

const FAVOURITES_KEY = 'rasa.favourites.v1';
const HOME_CACHE_KEY = 'rasa.home-cache.v1';

export const hydrateLocalDataFromStorage = async (dispatch: AppDispatch): Promise<void> => {
  try {
    const [favouritesJson, cacheJson] = await Promise.all([
      AsyncStorage.getItem(FAVOURITES_KEY),
      AsyncStorage.getItem(HOME_CACHE_KEY),
    ]);
    dispatch(
      restoreLocalData({
        favourites: favouritesJson ? (JSON.parse(favouritesJson) as RecipeSummary[]) : [],
        homeCache: cacheJson ? (JSON.parse(cacheJson) as HomeCache) : null,
      }),
    );
  } catch {
    dispatch(restoreLocalData({ favourites: [], homeCache: null }));
  }
};

export const hydrateLocalData = createAsyncThunk<void, void, { dispatch: AppDispatch }>(
  'localData/hydrate',
  async (_, { dispatch }) => hydrateLocalDataFromStorage(dispatch),
);

export async function persistFavourites(favourites: RecipeSummary[]): Promise<void> {
  await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
}

export async function persistHomeCache(cache: HomeCache): Promise<void> {
  await AsyncStorage.setItem(HOME_CACHE_KEY, JSON.stringify(cache));
}

export function saveHomeCache(cache: HomeCache, dispatch: AppDispatch): void {
  dispatch(setHomeCache(cache));
  void persistHomeCache(cache).catch(() => undefined);
}

export const toggleFavouriteAndPersist = createAsyncThunk<void, RecipeSummary, { dispatch: AppDispatch; state: RootState }>(
  'localData/toggleFavouriteAndPersist',
  async (recipe, { dispatch, getState }) => {
    dispatch(toggleFavourite(recipe));
    await persistFavourites(getState().localData.favourites).catch(() => undefined);
  },
);
