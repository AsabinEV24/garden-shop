import { API_URL } from '../constants';

const request = async (path, options) => {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  const data = await response.json();
  // бэкенд возвращает ошибки со статусом 200 и полем status: 'ERR'
  if (data && data.status === 'ERR') {
    throw new Error(data.message);
  }
  return data;
};

const postJson = (path, body) =>
  request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

export const api = {
  getCategories: () => request('/categories/all'),
  getCategoryProducts: (id) => request(`/categories/${id}`),
  getProducts: () => request('/products/all'),
  getProduct: (id) => request(`/products/${id}`).then((data) => data[0]),
  sendSaleRequest: (body) => postJson('/sale/send', body),
  sendOrder: (body) => postJson('/order/send', body),
};
