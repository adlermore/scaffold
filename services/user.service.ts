import { apiClient } from "@/lib/axios";
import type { ApiResponse, User, PaginatedResponse } from "@/types";

export async function getUsers(page = 1, perPage = 10): Promise<PaginatedResponse<User>> {
  const { data } = await apiClient.get<PaginatedResponse<User>>("/users", {
    params: { page, perPage },
  });
  return data;
}

export async function getUserById(id: string): Promise<User> {
  const { data } = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
  return data.data;
}

export async function updateUser(id: string, payload: Partial<User>): Promise<User> {
  const { data } = await apiClient.patch<ApiResponse<User>>(`/users/${id}`, payload);
  return data.data;
}

export async function deleteUser(id: string): Promise<void> {
  await apiClient.delete(`/users/${id}`);
}
