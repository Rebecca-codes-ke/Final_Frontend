// const API_BASE = "http://127.0.0.1:8000/api";

// function getToken() {
//   return localStorage.getItem("access_token") || "";
// }

// export async function api(path, { method = "GET", body } = {}) {
//   const token = getToken();

//   const res = await fetch(`${API_BASE}${path}`, {
//     method,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     },
//     body: body ? JSON.stringify(body) : undefined,
//   });

//   const isJson = res.headers.get("content-type")?.includes("application/json");
//   const payload = isJson ? await res.json().catch(() => ({})) : await res.text();

//   if (!res.ok) {
//     const msg = payload?.detail || payload?.message || (typeof payload === "string" ? payload : "");
//     throw new Error(msg || `Request failed (${res.status})`);
//   }

//   return payload;
// }

// // ✅ add this line:
// export const http = api;

// frontend/src/api/http.js
const API_BASE = "http://127.0.0.1:8000/api";

export async function http(path, { method = "GET", body, headers = {} } = {}) {
  const token = localStorage.getItem("access"); // ✅ same key your axios uses

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  // Try to parse JSON response safely
  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text || null;
  }

  if (!res.ok) {
    // show DRF errors clearly
    const msg =
      (data && typeof data === "object" && (data.detail || JSON.stringify(data))) ||
      (typeof data === "string" ? data : `Request failed (${res.status})`);
    throw new Error(msg);
  }

  return data;
}
