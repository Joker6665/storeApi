import { Router } from "express";
import { getAll, getOne, create, update, remove } from "../controllers/productController.js";
import { validateId } from "../middlewares/validateId.js";

const router = Router();

router.route("/").get(getAll).post(create);

// every route with :id goes through validateId first
router.route("/:id").get(validateId, getOne).put(validateId, update).delete(validateId, remove);

export default router;
