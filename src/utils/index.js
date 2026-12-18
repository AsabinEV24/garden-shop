import { API_URL } from '../constants';

export const getImageUrl = (path) => (path ? `${API_URL}${path}` : '');

export const hasDiscount = (product) =>
  product.discont_price !== null &&
  product.discont_price !== undefined &&
  product.discont_price < product.price;

export const getActualPrice = (product) =>
  hasDiscount(product) ? product.discont_price : product.price;

export const getDiscountPercent = (product) =>
  Math.round(100 - (product.discont_price / product.price) * 100);

export const formatPrice = (value) => `$${Number.isInteger(value) ? value : value.toFixed(2)}`;

// итог в корзине по макету: всегда два знака после запятой — "$541,00"
export const formatTotal = (value) => `$${value.toFixed(2).replace('.', ',')}`;
