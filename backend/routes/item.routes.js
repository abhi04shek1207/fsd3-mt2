import { Router } from "express";
import {
  create,
  list,
  findItem,
  update,
  remove,
} from "../controllers/item.controller.js";
const router = Router();
router.route("/").get(list).post(create);
router
  .route("/:id")
  .all(findItem)
  .get((req, res) => res.json(req.item))
  .put(update)
  .delete(remove);
export default router;
