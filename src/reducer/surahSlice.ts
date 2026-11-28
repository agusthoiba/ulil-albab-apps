//userSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import SurahRest from '../rest/Surah.rest';
import { API_URL } from '../config';
import { SurahResp } from '../models/Quran';

export const getSurahAsync = createAsyncThunk(
  'surah/getSurah',
  async () => {
    const surahObj = new SurahRest(API_URL);
    const response = await surahObj.get();
    return response;
  }
);

const surahSlice = createSlice({
  name: 'surah',
  initialState: {
    data: [] as SurahResp[],
    loading: false,
    error: null as string | null,
  },
  reducers: {
    addSurah: (state, action) => {
      state.data.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSurahAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSurahAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getSurahAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      });
  },
});

export const { addSurah } = surahSlice.actions;

export default surahSlice.reducer;
