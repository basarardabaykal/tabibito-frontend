import type { LoginRequest } from "../models/Auth";
import { api } from "./api";

export async function login(loginRequest: LoginRequest) {
  const formData = new URLSearchParams();
  formData.append("username", loginRequest.username);
  formData.append("password", loginRequest.password);

  const response = await api.post("/login", formData, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  return response.data;
}
