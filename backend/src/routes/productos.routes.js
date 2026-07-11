import { Router } from "express";
import { authRequired } from "../middlewares/validateToken.js";
import { validateSchema } from "../middlewares/validator.middleware.js";
import { getProducto, createProducto,updateProducto,deleteProducto, selectIngredientes, getIngredientes, getAProducto } from "../controllers/productos.controllers.js";
import { bodyProductos,bodyProductosIngrdientes } from "../schemas/productos.schema.js";

const router = new Router();

router.get('/', authRequired, getProducto);
router.post('/', authRequired, validateSchema(bodyProductos), createProducto);
router.put('/:id',authRequired, validateSchema(bodyProductos), updateProducto);
router.delete('/:id', authRequired, deleteProducto);
router.post('/:id/ingredientes', authRequired,validateSchema(bodyProductosIngrdientes), selectIngredientes);
router.get('/:id/ingredientes', authRequired, getIngredientes)
router.get('/:id', authRequired, getAProducto)

export default router;