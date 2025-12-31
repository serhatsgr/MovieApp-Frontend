import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import ratingsReducer from './slices/ratingsSlice';
import interactionReducer from './slices/interactionSlice';

import { injectStore } from '../api/axiosInstance';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    ratings: ratingsReducer,
    interaction: interactionReducer
  },
});

injectStore(store); 

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;