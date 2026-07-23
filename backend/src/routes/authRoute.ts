import { Router } from "express";

import {
  register,
  login,
} from "../controllers/authController";

import { profile } from "../controllers/userController";

import { upload } from "../middlewares/upload";

import { authentication } from "../middlewares/authentication";

const router = Router();

router.post(
  "/register",
  upload.single("profilePicture"),
  register
);

router.post("/login", login);

router.get(
  "/profile",
  authentication,
  profile
);

export default router;