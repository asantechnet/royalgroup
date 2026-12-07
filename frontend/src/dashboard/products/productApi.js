import { ensureCsrfCookie, httpClient } from "../../api/httpClient";

export const listPosts = (params) => httpClient.get("/products", { params }).then((r) => r.data);
export const getPost = (id) => httpClient.get(`/products/${id}`).then((r) => r.data.data);
export const listCategories = () => httpClient.get("/product-categories").then((r) => r.data);
export async function savePost(id, values) {
  await ensureCsrfCookie();
  const response = id ? await httpClient.put(`/products/${id}`, values) : await httpClient.post("/products", values);
  return response.data.data;
}
export async function deletePost(id) { await ensureCsrfCookie(); await httpClient.delete(`/products/${id}`); }
export async function saveCategory(id, values) {
  await ensureCsrfCookie();
  const response = id ? await httpClient.put(`/product-categories/${id}`, values) : await httpClient.post("/product-categories", values);
  return response.data;
}

export async function deleteCategory(id) { await ensureCsrfCookie(); await httpClient.delete(`/product-categories/${id}`); }
