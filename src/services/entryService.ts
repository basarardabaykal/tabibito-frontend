import toast from "react-hot-toast";
import type { NewEntry } from "../models/Entry";
import { api } from "./api";

import axios from "axios";
export async function readEntries() {
  try {
    const response = await api.get("/entries");
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data.detail);
    }
    return [];
  }
}

export async function readEntry(id: string) {
  try {
    const response = await api.get(`/entries/${id}`);
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data.detail);
    }
    return undefined;
  }
}

export async function createEntry(new_entry: NewEntry) {
  try {
    const token = localStorage.getItem("access_token");
    await api.post("/entry", new_entry, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data.detail);
    }
  }
}
