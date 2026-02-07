import { http } from "./http";

// base is already "http://127.0.0.1:8000/api" in http.js

export const salesApi = {
  // admin gets all, merch gets theirs because of backend queryset logic
  list() {
    return http("/sales/");
  },

  create(payload) {
    return http("/sales/", { method: "POST", body: payload });
  },

  update(id, patch) {
    return http(`/sales/${id}/`, { method: "PATCH", body: patch });
  },

  remove(id) {
    return http(`/sales/${id}/`, { method: "DELETE" });
  },
};
