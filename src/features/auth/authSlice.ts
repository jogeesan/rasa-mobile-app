import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthUser } from './authTypes';

interface AuthState {
  user: AuthUser | null;
  hydrated: boolean;
}

const initialState: AuthState = { user: null, hydrated: false };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    restoreSession(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
      state.hydrated = true;
    },
    signIn(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
    },
    signOut(state) {
      state.user = null;
    },
  },
});

export const { restoreSession, signIn, signOut } = authSlice.actions;
export const authReducer = authSlice.reducer;
