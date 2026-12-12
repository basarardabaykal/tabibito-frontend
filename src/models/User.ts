export type Role = "user" | "admin";

export interface User {
  email: string;
  role: Role;
}

export interface NewUser {
  email: string;
  password: string;
}
