const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

async function request(path, { method = 'GET', headers = {}, body } = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  const payload = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message =
      payload && typeof payload === 'object' && payload.message ? payload.message : `Request failed (${res.status})`;
    throw new Error(message);
  }

  return payload;
}

export async function apiRegister({ email, password, name, role }) {
  return request('/api/auth/register', { method: 'POST', body: { email, password, name, role } });
}

export async function apiLogin({ email, password }) {
  return request('/api/auth/login', { method: 'POST', body: { email, password } });
}

export async function apiMe(token) {
  return request('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
}

export async function apiFetchProducts() {
  return request('/api/products');
}

export async function apiFetchProductById(id) {
  return request(`/api/products/${id}`);
}

export async function apiCreateProduct(token, product) {
  return request('/api/products', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: product,
  });
}

export async function apiUpdateProduct(token, id, product) {
  return request(`/api/products/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: product,
  });
}

export async function apiDeleteProduct(token, id) {
  return request(`/api/products/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function apiFetchOrders(token) {
  return request('/api/orders', { headers: { Authorization: `Bearer ${token}` } });
}

export async function apiFetchOrderById(token, id) {
  return request(`/api/orders/${id}`, { headers: { Authorization: `Bearer ${token}` } });
}

export async function apiCreateOrder(token, order) {
  return request('/api/orders', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: order });
}

export async function apiUpdateOrderStatus(token, id, status) {
  return request(`/api/orders/${id}/status`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: { status },
  });
}

export const STORAGE_KEYS = {
  TOKEN: 'lajaward_token',
};
