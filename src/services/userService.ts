import type { NewUser } from "../models/User";
import { api } from "./api";

export async function createUser(newUser: NewUser) {
  const response = await api.post("/users", newUser);
  return response.data;
}
