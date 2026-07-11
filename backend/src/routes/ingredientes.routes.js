import { Router } from "express";
import { authRequired } from "../middlewares/validateToken.js";
import { getIngredientes, createIngrediente,updateIngrediente, deleteIngrediente, getAIngrediente} from "../controllers/ingredientes.controllers.js";
import { bodyIngredientes } from "../schemas/ingredientes.schema.js";
import { validateSchema } from "../middlewares/validator.middleware.js";

const router = Router();

router.get('/', authRequired, getIngredientes);
router.post('/', authRequired, validateSchema(bodyIngredientes), createIngrediente);
router.put('/:id',authRequired, validateSchema(bodyIngredientes), updateIngrediente);
router.delete('/:id', authRequired, deleteIngrediente);
router.get('/:id', authRequired, getAIngrediente)

export default router;