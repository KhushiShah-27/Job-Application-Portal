
import express from "express";

import {
  applyForJob,
  getMyApplications,
  getApplicationById,
} from "../controllers/applicationController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", applyForJob);

router.get("/my-applications", getMyApplications);

router.get("/:id", getApplicationById);

export default router;
