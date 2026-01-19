import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import searchReducer from '../features/candidate/searchSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    search: searchReducer,
  },
});

// Infer types for the entire store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
