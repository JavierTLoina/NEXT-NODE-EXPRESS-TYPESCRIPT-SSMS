import { getGuitarsController } from "../controllers/guitarController.js";
import { Router } from "express";

const router = Router();

router.get("/", getGuitarsController);
export default router;
