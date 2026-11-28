/**
 * Single source of truth for where the frontend sends API requests.
 *
 * - Production (Vercel): set VITE_API_URL to the deployed backend origin,
 *   e.g. https://<your-service>.onrender.com. Vite bakes it in at build time.
 * - Local development: falls back to the local uvicorn server.
 */

export const LOCAL_BACKEND_URL = 'http://127.0.0.1:8000';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);

export function isLocalUrl(url: string): boolean {
  try {
    return LOCAL_HOSTS.has(new URL(url).hostname);
  } catch {
    return false;
  }
}

function pageIsLocal(): boolean {
  if (typeof window === 'undefined') return true;
  return LOCAL_HOSTS.has(window.location.hostname);
}

export function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

/**
 * Resolve the backend origin. Returns '' when the site is served publicly but no
 * backend URL was configured at build time, so the UI can explain the problem
 * instead of silently calling the visitor's own computer (127.0.0.1).
 */
export function resolveApiBaseUrl(envUrl: string | undefined = import.meta.env.VITE_API_URL): string {
  const configured = normalizeBaseUrl(envUrl ?? '');
  if (configured) return configured;
  return pageIsLocal() ? LOCAL_BACKEND_URL : '';
}

export const API_BASE_URL = resolveApiBaseUrl();
