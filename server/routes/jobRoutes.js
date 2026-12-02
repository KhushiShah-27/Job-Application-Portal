
import express from "express";

import {
  getAllJobs,
  getJobById,
} from "../controllers/jobController.js";

const router = express.Router();

// Get all active jobs
router.get("/", getAllJobs);

// Get individual job details
router.get("/:id", getJobById);

export default router;
