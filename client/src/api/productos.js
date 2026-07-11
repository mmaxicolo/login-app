import { productosInstance } from "./axios";
export const getProductosRequest = () => productosInstance.get('/');
export const createProductoRequest = (producto) => productosInstance.post('/', producto);
export const updateProductoRequest = (id, producto) => productosInstance.put(`/${id}`, producto);
export const deleteProductoRequest = (id) => productosInstance.delete(`/${id}`);
export const getIngredientesProductoRequest = (id) => productosInstance.get(`/${id}/ingredientes`);
export const selectIngredientesRequest = (id, ingredientes) => productosInstance.post(`/${id}/ingredientes`, ingredientes);
export const getProductoRequest = (id) => productosInstance.get(`/${id}`);