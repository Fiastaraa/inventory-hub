import { Router } from "express";
import { transfer } from "../controllers/transferController";
import { apiKey } from "../middlewares/apiKey";
import { logger } from "../middlewares/logger";

const router = Router();

router.post(
  "/",
  logger,
  apiKey,
  transfer
);

export default router;