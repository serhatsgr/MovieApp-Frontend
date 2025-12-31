import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DtoFilm } from '../../models/film';
import favoriteService from '../../services/favoriteService';
import watchedService from '../../services/watchedService';

interface InteractionState {
  favorites: DtoFilm[];
  watched: DtoFilm[];
  loading: boolean;
}

const initialState: InteractionState = {
  favorites: [],
  watched: [],
  loading: false,
};

export const fetchFavorites = createAsyncThunk('interaction/fetchFav', async () => {
  const res = await favoriteService.getFavorites();
  return res.data;
});

export const toggleFavorite = createAsyncThunk(
  'interaction/toggleFav',
  async ({ film, isFav }: { film: DtoFilm; isFav: boolean }, { rejectWithValue }) => {
    try {
      if (isFav) await favoriteService.removeFavorite(film.id);
      else await favoriteService.addFavorite(film.id);
      return { film, isAdded: !isFav };
    } catch (e) { return rejectWithValue('Hata'); }
  }
);

export const fetchWatched = createAsyncThunk('interaction/fetchWatched', async () => {
  const res = await watchedService.getWatched();
  return res.data;
});

export const toggleWatched = createAsyncThunk(
  'interaction/toggleWatched',
  async ({ film, isWatched }: { film: DtoFilm; isWatched: boolean }, { rejectWithValue }) => {
    try {
      if (isWatched) await watchedService.unmarkWatched(film.id);
      else await watchedService.markWatched(film.id);
      return { film, isAdded: !isWatched };
    } catch (e) { return rejectWithValue('Hata'); }
  }
);

const interactionSlice = createSlice({
  name: 'interaction',
  initialState,
  reducers: {
      clearInteractions: (state) => {
          state.favorites = [];
          state.watched = [];
      }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchFavorites.fulfilled, (state, action) => {
      state.favorites = action.payload;
    });
    builder.addCase(toggleFavorite.fulfilled, (state, action) => {
      const { film, isAdded } = action.payload;
      if (isAdded) state.favorites.push(film);
      else state.favorites = state.favorites.filter(f => f.id !== film.id);
    });

    builder.addCase(fetchWatched.fulfilled, (state, action) => {
      state.watched = action.payload;
    });
    builder.addCase(toggleWatched.fulfilled, (state, action) => {
      const { film, isAdded } = action.payload;
      if (isAdded) state.watched.push(film);
      else state.watched = state.watched.filter(f => f.id !== film.id);
    });
  }
});

export const { clearInteractions } = interactionSlice.actions;
export default interactionSlice.reducer;