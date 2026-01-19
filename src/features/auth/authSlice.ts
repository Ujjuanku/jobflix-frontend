import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from './types';
import axios from 'axios';

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

export const login = createAsyncThunk<LoginResponse, LoginRequest>(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      // Await the axios call and store the response
      const res = await axios.post<LoginResponse>(
        'http://localhost:8080/auth/login',
        payload
      );

      return res.data;
    } catch (e: any) {
      return rejectWithValue(
        e?.response?.data?.message || 'Login failed'
      );
    }
  }
);

const initialState: AuthState = {
  token: null,
  user: null,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.status = 'authenticated';
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'error';
        state.error = (action.payload as string) || 'Login failed';
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
