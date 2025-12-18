import api from "./axios";

export const getSubscriptions = async () => {
  const response = await api.get("/subscriptions/");
  return response.data;
};
export const createSubscription = (data) => api.post("/subscriptions/", data);
export const updateSubscription = (id, data) => api.put(`/subscriptions/${id}/`, data);
export const deleteSubscription = (id) => api.delete(`/subscriptions/${id}/`);
