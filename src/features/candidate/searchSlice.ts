import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SearchParams } from './types';

const initialState: SearchParams = {
  query: '',
  location: '',
  salaryMin: null,
  salaryMax: null,
};

const searchSlice = createSlice({
  name: 'candidate/search',
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    setLocation(state, action: PayloadAction<string>) {
      state.location = action.payload;
    },
    setSalaryRange(
      state,
      action: PayloadAction<{ min: number | null; max: number | null }>
    ) {
      state.salaryMin = action.payload.min;
      state.salaryMax = action.payload.max;
    },
    resetSearch() {
      return initialState;
    }
  }
});

export const { setQuery, setLocation, setSalaryRange, resetSearch } = searchSlice.actions;
export default searchSlice.reducer;
