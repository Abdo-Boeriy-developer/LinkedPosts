import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    userName: "abdo",
    count: 0,
  },
  reducers: {
    increase(state, action) {
      state.count += 1;
    },

    decrease(state, action) {
      state.count -= 1;
    },
    increaseByAmount(state, action) {
      state.count += action.payload;
    },
  },
});

export default counterSlice.reducer;

export let { increase, decrease, increaseByAmount } = counterSlice.actions;
