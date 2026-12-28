const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function request(path, options = {}) {
  const response = await fetch(BASE_URL + path, {
    ...options,
    headers: {
      "content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API 요청 실패: ${response.status}`);
  }
  const text = await response.text();

  return text ? JSON.parse(text) : null;
}
