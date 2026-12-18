import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api';

export const fetchCategories = createAsyncThunk('categories/fetchAll', api.getCategories, {
  // не перезапрашиваем, если категории уже загружены или грузятся
  condition: (_, { getState }) => {
    const { status } = getState().categories;
    return status !== 'loading' && status !== 'succeeded';
  },
});

export const fetchCategoryProducts = createAsyncThunk(
  'categories/fetchProducts',
  api.getCategoryProducts
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
    current: {
      category: null,
      products: [],
      status: 'idle',
      error: null,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.list = payload;
      })
      .addCase(fetchCategories.rejected, (state, { error }) => {
        state.status = 'failed';
        state.error = error.message;
      })
      .addCase(fetchCategoryProducts.pending, (state, { meta }) => {
        state.current = {
          category: null,
          products: [],
          status: 'loading',
          error: null,
          requestId: meta.requestId,
        };
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, { payload, meta }) => {
        // игнорируем ответ устаревшего запроса (пользователь уже ушёл на другую категорию)
        if (state.current.requestId !== meta.requestId) return;
        state.current.status = 'succeeded';
        state.current.category = payload.category;
        state.current.products = payload.data;
      })
      .addCase(fetchCategoryProducts.rejected, (state, { error, meta }) => {
        if (state.current.requestId !== meta.requestId) return;
        state.current.status = 'failed';
        state.current.error = error.message;
      });
  },
});

export const selectCategories = (state) => state.categories;
export const selectCurrentCategory = (state) => state.categories.current;

export default categoriesSlice.reducer;
