import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./store";

export const store = configureStore({
  reducer: {
    counterReducer,
  },
});
