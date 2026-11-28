//userSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import SurahRest from '../rest/Surah.rest';
import { API_URL } from '../config';
import { Ayah } from '../models/Quran';

export const getAllAyahAsync = createAsyncThunk(
  'surah/getAllAyah',
  async () => {
    const surahObj = new SurahRest(API_URL);
    const response = await surahObj.getAllAyah();
    return response;
  }
);

const ayahAllSlice = createSlice({
  name: 'ayahAll',
  initialState: {
    data: [] as Ayah[],
    loading: false,
    error: null as string | null,
  },
  reducers: {
    addAyah: (state, action) => {
      state.data.push(action.payload);
    },
    removeAyah: (state, action) => {
      state.data = state.data.filter(data => data.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllAyahAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllAyahAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getAllAyahAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? null;
      });
  },
});

export const { addAyah, removeAyah } = ayahAllSlice.actions;

export default ayahAllSlice.reducer;
