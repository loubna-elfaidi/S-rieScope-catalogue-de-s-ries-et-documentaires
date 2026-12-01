import { api } from "./api.js";

export async function getAll(params = {}) {
  const response = await api.get("/series", { params });
  return response.data;
}
// pour ajouter
export async function create(serie) {
  const response = await api.post("/series", serie);
  return response.data;
}