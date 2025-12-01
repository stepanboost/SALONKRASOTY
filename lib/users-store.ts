// Простое хранилище для пользователей в памяти
// В продакшене заменить на БД

import { User } from "@/data/types"
import { users as initialUsers } from "@/data/users"

// Расширяем User для хранения пароля
export interface UserWithPassword extends User {
  password: string
}

let usersStore: UserWithPassword[] = initialUsers.map((user) => ({
  ...user,
  password: "admin123", // Дефолтный пароль для существующих пользователей
}))

export function getUsers(): UserWithPassword[] {
  return usersStore
}

export function getUserByEmail(email: string): UserWithPassword | undefined {
  return usersStore.find((u) => u.email === email)
}

export function addUser(user: Omit<UserWithPassword, "id">): UserWithPassword {
  const newUser: UserWithPassword = {
    ...user,
    id: Date.now().toString(),
  }
  usersStore.push(newUser)
  return newUser
}

export function getUserById(id: string): UserWithPassword | undefined {
  return usersStore.find((u) => u.id === id)
}

