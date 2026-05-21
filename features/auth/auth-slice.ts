import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authApi, AuthUser } from './auth-api';

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    clearAuthState() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.user = action.payload.user;
      })
      .addMatcher(authApi.endpoints.getCurrentUser.matchFulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.user = {
          id: action.payload.userId,
          username: action.payload.username,
          email: action.payload.email,
          role: action.payload.role,
          fullName: null,
        };
      })
      .addMatcher(authApi.endpoints.logout.matchFulfilled, () => initialState)
      .addMatcher(authApi.endpoints.getCurrentUser.matchRejected, () => initialState);
  },
});

export const { setAuth, clearAuthState } = authSlice.actions;
export default authSlice.reducer;
