import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import ratingService from '../../services/ratingService';
import NetInfo from '@react-native-community/netinfo';
import * as SecureStore from 'expo-secure-store';

interface PendingRating {
  filmId: number;
  score: number;
  timestamp: number;
}

interface RatingsState {
  myRatings: Record<number, number>; // filmId -> score
  pendingRatings: PendingRating[]; // Offline kuyruğu
  loading: boolean;
}

const initialState: RatingsState = {
  myRatings: {},
  pendingRatings: [],
  loading: false,
};

export const rateMovie = createAsyncThunk(
  'ratings/rateMovie',
  async ({ filmId, score }: { filmId: number; score: number }, { dispatch, rejectWithValue }) => {
    try {
      const netInfo = await NetInfo.fetch();
      
      if (!netInfo.isConnected) {
        return { filmId, score, offline: true };
      }

      await ratingService.submitRating(filmId, score);
      return { filmId, score, offline: false };

    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchMyRating = createAsyncThunk(
  'ratings/fetchMyRating',
  async (filmId: number) => {
    const response = await ratingService.getMyRating(filmId);
    return { filmId, score: response.data.score };
  }
);

const ratingsSlice = createSlice({
  name: 'ratings',
  initialState,
  reducers: {
    clearPendingRating: (state, action: PayloadAction<number>) => {
      state.pendingRatings = state.pendingRatings.filter(r => r.filmId !== action.payload);
    },
    restoreQueue: (state, action: PayloadAction<PendingRating[]>) => {
        state.pendingRatings = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMyRating.fulfilled, (state, action) => {
      state.myRatings[action.payload.filmId] = action.payload.score;
    });

    builder.addCase(rateMovie.pending, (state, action) => {
      const { filmId, score } = action.meta.arg;
      state.myRatings[filmId] = score; 
    });

    builder.addCase(rateMovie.fulfilled, (state, action) => {
      if (action.payload.offline) {
        const { filmId, score } = action.payload;
        state.pendingRatings = state.pendingRatings.filter(r => r.filmId !== filmId);
        state.pendingRatings.push({ filmId, score, timestamp: Date.now() });
        
        SecureStore.setItemAsync('offline_ratings_queue', JSON.stringify(state.pendingRatings));
      }
    });

    builder.addCase(rateMovie.rejected, (state, action) => {
    });
  }
});

export const { clearPendingRating, restoreQueue } = ratingsSlice.actions;
export default ratingsSlice.reducer;