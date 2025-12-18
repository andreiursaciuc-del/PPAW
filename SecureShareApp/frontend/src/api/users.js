import api from "./axios";

export async function getUsers() {
  const response = await api.get("/users/");
  return response.data;
}

export function createUser(data) {
  return api.post("/users/", data);
}

export function deleteUser(id) {
  return api.delete(`/users/${id}/`);
}
