
export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
  });
}

export async function testBackend() {
  const response = await apiFetch("/api/test");

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return await response.text();
}
