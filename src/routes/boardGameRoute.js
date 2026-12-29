import { Router } from "express";
import BoardGameController from "../controllers/BoardGameController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = Router();

router.get("/boardgames", BoardGameController.GetAll);
router.get("/boardgames/:id", BoardGameController.GetOne);
router.post("/boardgames", auth.authUser, BoardGameController.Create);
router.patch("/boardgames/:id", auth.authUser, admin.checkAdmin, BoardGameController.Update);
router.delete("/boardgames/:id", auth.authUser, admin.checkAdmin, BoardGameController.Delete);

export default router;
