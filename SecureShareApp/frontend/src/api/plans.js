import api from "./axios";

export async function getPlans() {
  const response = await api.get("/plans/");
  return response.data;
}

export function addPlan(data) {
  return api.post("/plans/", data);
}

export async function deletePlan(planId) {
  return api.delete(`/plans/${planId}/`);
}
