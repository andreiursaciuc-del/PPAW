import api from "./axios";

export const getSharedLinks = async () => {
  const response = await api.get("/links/");
  return response.data;
};
export const createSharedLink = (data) => api.post("/links/create/", data);
export const deleteSharedLink = (id) => api.delete(`/links/${id}/`);
