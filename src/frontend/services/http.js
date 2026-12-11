/**
 * Lightweight HTTP helper for future API integrations.
 */
export async function httpGet(url, options = {}) {
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json", ...(options.headers ?? {}) },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}