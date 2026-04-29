import { api } from "./api";

export async function fetchBooks(query) {
  const response = await api.get("/books", {
    params: query ? { query } : undefined,
  });
  return response.data;
}

export async function fetchBookById(id) {
  const response = await api.get(`/books/${id}`);
  return response.data;
}

export async function createBook(payload) {
  const response = await api.post("/books", payload);
  return response.data;
}

export async function updateBook(id, payload) {
  const response = await api.put(`/books/${id}`, payload);
  return response.data;
}

export async function deleteBook(id) {
  await api.delete(`/books/${id}`);
}
