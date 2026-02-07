
import client from "./client";

export const storesApi = {
  list: async () => {
    const res = await client.get("/stores/");
    return res.data;
  },

  create: async (payload) => {
    const res = await client.post("/stores/", payload);
    return res.data;
  },
};
