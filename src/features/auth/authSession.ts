import * as SecureStore from 'expo-secure-store';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch } from '../../app/store';
import { AuthResponse, AuthUser } from './authTypes';
import { restoreSession, signOut, signIn } from './authSlice';

const SESSION_KEY = 'rasa.session';

type StoredSession = { token: string; user: AuthUser };

export const hydrateSession = createAsyncThunk<void, void, { dispatch: AppDispatch }>(
  'auth/hydrate',
  async (_, { dispatch }) => {
    try {
      const serialized = await SecureStore.getItemAsync(SESSION_KEY);
      const session = serialized ? (JSON.parse(serialized) as StoredSession) : null;
      dispatch(restoreSession(session?.user ?? null));
    } catch {
      dispatch(restoreSession(null));
    }
  },
);

export async function saveSession(response: AuthResponse, dispatch: AppDispatch): Promise<void> {
  const user: AuthUser = {
    id: response.id,
    username: response.username,
    firstName: response.firstName,
    lastName: response.lastName,
  };

  await SecureStore.setItemAsync(
    SESSION_KEY,
    JSON.stringify({ token: response.accessToken, user } satisfies StoredSession),
  );
  dispatch(signIn(user));
}

export async function clearSession(dispatch: AppDispatch): Promise<void> {
  await SecureStore.deleteItemAsync(SESSION_KEY);
  dispatch(signOut());
}
