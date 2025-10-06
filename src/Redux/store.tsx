// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { reminderApi } from "../Redux/reminderApi";

export const store = configureStore({
  reducer: {
    [reminderApi.reducerPath]: reminderApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(reminderApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
