import { api } from './api'

export interface User {
  id: string
  name: string
  email: string
  cpf: string
  phone: string
  birthDate: string
  createdAt: string
  updatedAt: string | null
}

export interface UserInput {
  name: string
  email: string
  cpf: string
  phone: string
  birthDate: string
}

interface ListUsersResponse {
  users: User[]
  total: number
  page: number
  perPage: number
}

interface UserResponse {
  user: User
}

export async function listUsers(page: number, perPage: number, query: string) {
  const response = await api.get<ListUsersResponse>('/users', {
    params: { page, perPage, q: query || undefined },
  })

  return response.data
}

export async function createUser(data: UserInput) {
  const response = await api.post<UserResponse>('/users', data)

  return response.data
}

export async function updateUser(id: string, data: UserInput) {
  const response = await api.put<UserResponse>(`/users/${id}`, data)

  return response.data
}

export async function deleteUser(id: string) {
  await api.delete(`/users/${id}`)
}
