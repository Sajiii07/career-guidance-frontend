export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function testBackend() {
  const response = await fetch(`${API_URL}/api/test`);

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return await response.text();
}