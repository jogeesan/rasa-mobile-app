import { configureStore } from '@reduxjs/toolkit';
import { recipeApi } from '../features/recipes/recipeApi';
import { authReducer } from '../features/auth/authSlice';
import { localDataReducer } from '../features/favourites/localDataSlice';
import { networkReducer } from './network/networkSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    localData: localDataReducer,
    network: networkReducer,
    [recipeApi.reducerPath]: recipeApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(recipeApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
