import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  products: [],
  isLoading: false,
  error: null,
};

const getProducts = createAsyncThunk("productSlice/getProducts", async () => {
  const { data } = await axios.get(
    `https://ecommerce.routemisr.com/api/v1/products`
  );
  console.log("getProducts", data);
  return data.data;
});

const productSlice = createSlice({
  name: "productSlice",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state, action) => {
      state.isLoading = true;
    });
  },
});
