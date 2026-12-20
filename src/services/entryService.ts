import type { NewEntry } from "../models/Entry";
import { api } from "./api";

export async function readEntries() {
  try {
    const response = await api.get("/entries");
    return response.data.data;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function readEntry(id: string) {
  try {
    const response = await api.get(`/entries/${id}`);
    return response.data.data;
  } catch (error) {
    console.log(error);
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
    console.log(error);
  }
}
