import axios from "axios";
import toast from "react-hot-toast";
import type { NewUser } from "../models/User";
import { api } from "./api";

export async function createUser(newUser: NewUser) {
  try {
    const response = await api.post("/users", newUser);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data.detail);
    }
    return undefined;
  }
}

export async function readCurrentUser() {
  try {
    const token = localStorage.getItem("access_token");
    const response = await api.get("/users/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data.detail);
    }
    return undefined;
  }
}
