import type { NewUser } from "../models/User";
import { api } from "./api";

export async function createUser(newUser: NewUser) {
  const response = await api.post("/users", newUser);
  return response.data;
}

export async function readCurrentUser() {
  const token = localStorage.getItem("access_token");
  const response = await api.get("/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}
