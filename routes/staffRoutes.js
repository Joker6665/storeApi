import { Router } from "express";
import { getAll, getOne, create } from "../controllers/staffController.js";
import { validateId } from "../middlewares/validateId.js";

const router = Router();

router.route("/").get(getAll).post(create);
router.get("/:id", validateId, getOne);

export default router;
