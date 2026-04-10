import { configureStore } from "@reduxjs/toolkit";
import examReducer from "./slices/examSlice";

export const store = configureStore({
  reducer: {
    exam: examReducer,
  },
});

// Types (VERY IMPORTANT)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;