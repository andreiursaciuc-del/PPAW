import api from "./axios";

export const getDocuments = async () => {
  const response = await api.get("/documents/");
  return response.data;
};
export const uploadDocument = (formData) => api.post("/documents/upload/", formData);
export const deleteDocument = (id) => api.delete(`/documents/${id}/`);
