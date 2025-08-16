import { Router } from "express";
import { clientController } from "../controllers/clientController.js";

export const router = Router();

router.get("/clients", clientController.get)
router.post("/clients", clientController.create)
router.put("/clients", clientController.update)
router.delete("/clients", clientController.delete)
router.get("/clients/search", clientController.search)

export default router;