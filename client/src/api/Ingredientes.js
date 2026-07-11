import {ingredientesInstance} from "./axios.js";

export const getIngredientesRequest = () => ingredientesInstance.get(`/`);
export const createIngredientesRequest = (ingrediente) => ingredientesInstance.post(`/`,ingrediente)
export const updateIngredientesRequest = (ingrediente, id) => ingredientesInstance.put(`/${id}`,ingrediente)
export const deleteIngredientesRequest = (id) => ingredientesInstance.delete(`/${id}`);
export const getAIngredienteRequest = id => ingredientesInstance.get(`/${id}`);