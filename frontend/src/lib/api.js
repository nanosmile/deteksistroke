// Wrapper API ke backend Flask
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export async function apiFetch(path, options = {}, token = null) {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export const apiPost = (path, body, token) =>
  apiFetch(path, { method: 'POST', body: JSON.stringify(body) }, token);

export const apiGet = (path, token) =>
  apiFetch(path, { method: 'GET' }, token);

export const apiPut = (path, body, token) =>
  apiFetch(path, { method: 'PUT', body: JSON.stringify(body) }, token);
