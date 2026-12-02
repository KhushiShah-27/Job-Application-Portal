
import express from "express";

import {
  register,
  login,
  getMe,
} from "../controllers/authController.js";
import { uploadResume } from "../controllers/authController.js";
import uploadResumeMiddleware from "../middleware/uploadMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/register", register);
router.post("/login", login);

router.get("/me", authMiddleware, getMe);
router.post("/upload-resume",authMiddleware,uploadResumeMiddleware,uploadResume
);
export default router;
