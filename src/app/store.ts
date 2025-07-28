import { configureStore } from '@reduxjs/toolkit';
import templateReducer from '../features/templateSlice';

export const store = configureStore({
  reducer: {
    // auth: authReducer,
    template: templateReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
