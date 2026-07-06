export enum UserType {
  Patient = "patient",
  Physician = "physician",
  Advocate = "advocate",
  Internal = "internal",
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserType;
  createdAt: string;
  phone: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  role: UserType;
  phone: string;
}
