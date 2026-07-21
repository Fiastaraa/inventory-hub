import { Router } from "express";

import {
  hello,
  profile,
  login,
} from "../controllers/appController";

const router = Router();

router.get("/hello", hello);

router.get("/profile/:name", profile);

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Inventory API berjalan",
  });
});

router.post("/login", login);

export default router;