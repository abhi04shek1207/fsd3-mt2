import { useState, useEffect } from "react";
export const categories = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];
export async function request(path, method = "GET", body) {
  const res = await fetch((import.meta.env.VITE_API_URL || "/api") + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 204) return;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data)
    throw Error(data?.error || "Could not reach the campus server.");
  return data;
}
export const items = {
  list: () => request("/items"),
  get: (id) => request("/items/" + id),
  create: (data) => request("/items", "POST", data),
  update: (id, data) => request("/items/" + id, "PUT", data),
  remove: (id) => request("/items/" + id, "DELETE"),
};
export function useLoad(load) {
  const [state, set] = useState({});
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    load()
      .then((data) => {
        if (active) set({ data });
      })
      .catch((err) => {
        if (active) set({ error: err.message });
      });
    return () => {
      active = false;
    };
  }, [attempt, load]);
  return {
    ...state,
    retry: () => {
      set({});
      retry(attempt + 1);
    },
  };
}
