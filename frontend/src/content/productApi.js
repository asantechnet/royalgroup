import { httpClient } from "../api/httpClient";
export const listProducts = (params) => httpClient.get("/public/products", { params }).then((response) => response.data);
export const getProduct = (slug, locale) => httpClient.get(`/public/products/${encodeURIComponent(slug)}`, { params: { locale } }).then((response) => response.data.data);
