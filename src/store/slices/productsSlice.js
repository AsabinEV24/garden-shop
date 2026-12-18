import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api';

export const fetchProducts = createAsyncThunk('products/fetchAll', api.getProducts, {
  condition: (_, { getState }) => {
    const { status } = getState().products;
    return status !== 'loading' && status !== 'succeeded';
  },
});

export const fetchProduct = createAsyncThunk('products/fetchOne', api.getProduct);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
    current: {
      product: null,
      status: 'idle',
      error: null,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.list = payload;
      })
      .addCase(fetchProducts.rejected, (state, { error }) => {
        state.status = 'failed';
        state.error = error.message;
      })
      .addCase(fetchProduct.pending, (state, { meta }) => {
        state.current = { product: null, status: 'loading', error: null, requestId: meta.requestId };
      })
      .addCase(fetchProduct.fulfilled, (state, { payload, meta }) => {
        if (state.current.requestId !== meta.requestId) return;
        state.current.status = 'succeeded';
        state.current.product = payload;
      })
      .addCase(fetchProduct.rejected, (state, { error, meta }) => {
        if (state.current.requestId !== meta.requestId) return;
        state.current.status = 'failed';
        state.current.error = error.message;
      });
  },
});

export const selectProducts = (state) => state.products;
export const selectCurrentProduct = (state) => state.products.current;

export default productsSlice.reducer;
