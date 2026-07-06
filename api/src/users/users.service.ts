import { Injectable, NotFoundException } from "@nestjs/common";
import { v4 as uuid } from "uuid";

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

/**
 * IN-MEMORY data store — no database needed. The `users` array lives in memory
 * and resets whenever you restart the server. Perfect for a sandbox: all the
 * NestJS + REST patterns, zero DB setup.
 *
 * In the real app this logic would talk to a TypeORM repository instead of a
 * plain array — but the controller/service shape is identical.
 */
@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: uuid(),
      name: "Ada Patient",
      email: "ada@example.com",
      phone: "123-456-7890",
      role: UserType.Patient,
      createdAt: new Date().toISOString(),
    },
    {
      id: uuid(),
      name: "Dr. Grace Physician",
      email: "grace@example.com",
      phone: "234-567-8901",
      role: UserType.Physician,
      createdAt: new Date().toISOString(),
    },
    {
      id: uuid(),
      name: "Sam Advocate",
      email: "sam@example.com",
      phone: "345-678-9012",
      role: UserType.Advocate,
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(): User[] {
    // newest first
    return [...this.users].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  findOne(id: string): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  create(data: {
    name: string;
    email: string;
    role: UserType;
    phone?: string;
  }): User {
    console.log("Creating user with data:", data);
    const user: User = {
      id: uuid(),
      name: data.name,
      email: data.email,
      role: data.role,
      phone: data.phone ?? "",
      createdAt: new Date().toISOString(),
    };
    this.users.push(user);
    return user;
  }

  remove(id: string): void {
    const idx = this.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new NotFoundException(`User ${id} not found`);
    this.users.splice(idx, 1);
  }

  update(id: string, data: { email: string }): User {
    const user = this.findOne(id); // your existing method, throws 404 if not found
    user.email = data.email;
    return user;
  }
}
