import { Router } from "express";

import {
  hello,
  profile,
  login,
} from "../controllers/appController";

const router = Router();

router.get("/hello", hello);

router.get("/profile/:name", profile);

router.post("/login", login);

export default router;