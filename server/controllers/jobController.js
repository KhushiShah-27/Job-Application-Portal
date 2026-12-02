
import mongoose from "mongoose";
import Job from "../models/Job.js";

export const getAllJobs = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);

    const skip = (page - 1) * limit;

    const search = req.query.search?.trim();

    const filter = {
      status: "Active",
    };

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { company: { $regex: escapedSearch, $options: "i" } },
        { location: { $regex: escapedSearch, $options: "i" } },
      ];
    }
    const [jobs, totalJobs] = await Promise.all([
      Job.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Job.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Jobs fetched successfully.",
      data: {
        jobs,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalJobs / limit),
          totalJobs,
          limit,
          hasNextPage: page * limit < totalJobs,
          hasPreviousPage: page > 1,
        },
      },
    });

  } catch (error) {
    console.error("Get All Jobs Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch jobs.",
    });
  }
};


export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }
    const job = await Job.findOne({
      _id: id,
      status: "Active",
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or no longer available.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Job details fetched successfully.",
      data: job,
    });

  } catch (error) {
    console.error("Get Job By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch job details.",
    });
  }
};
