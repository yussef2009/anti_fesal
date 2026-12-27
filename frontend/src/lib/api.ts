import { STORAGE_KEYS } from './utils';

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.status = status;
    this.detail = detail;
  }
}

export type AuthScope = 'user' | 'captain' | 'admin' | 'none';

export function getStoredToken(scope: AuthScope = 'user'): string {
  if (scope === 'captain') {
    return sessionStorage.getItem(STORAGE_KEYS.captainToken) || '';
  }
  if (scope === 'admin') {
    return sessionStorage.getItem(STORAGE_KEYS.adminToken) || '';
  }
  if (scope === 'user') {
    return localStorage.getItem(STORAGE_KEYS.token) || '';
  }
  return '';
}

export interface RequestOptions extends RequestInit {
  authScope?: AuthScope;
}

export async function apiFetch<T = unknown>(
  url: string,
  options: RequestOptions = {}
): Promise<T> {
  const { authScope = 'user', headers: customHeaders, body, ...rest } = options;
  const headers = new Headers(customHeaders);

  const token = getStoredToken(authScope);
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  if (!isFormData && body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, {
    ...rest,
    headers,
    body,
  });

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null);

  if (!response.ok) {
    const detail =
      (data && typeof data === 'object' && ('detail' in data ? String(data.detail) : 'message' in data ? String(data.message) : '')) ||
      (typeof data === 'string' && data) ||
      `HTTP ${response.status}`;
    throw new ApiError(response.status, detail);
  }

  return data as T;
}
