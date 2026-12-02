
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import { uploadToCloudinary } from "../services/cloudinaryService.js";
import cloudinary from "../config/cloudinary.js";

export const register = async (req,res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
    });

    const token = generateToken(user._id.toString());

    return res.status(201).json({
      success: true,
      message: "Registration successful.",
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email.",
      });
    }

    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error during registration.",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = generateToken(user._id.toString());

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error during login.",
    });
  }
};


export const getMe = async (req, res) => {
  try {
  
    const user = req.user;

    return res.status(200).json({
      success: true,
      message: "User profile fetched successfully.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        resume: user.resume,
        createdAt: user.createdAt,
      },
    });

  } catch (error) {
    console.error("Get Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user profile.",
    });
  }
};



export const uploadResume = async (req, res) => {
  let uploadedFile;
  let currentStep = "Starting upload";

  try {
    console.log("Resume upload request received");

    currentStep = "Checking uploaded file";

    console.log("File received:", req.file ? req.file.originalname : "No file");

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume",
      });
    }
    currentStep = "Finding user";

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    currentStep = "Checking existing resume";

    if (user.resume?.publicId) {
      return res.status(409).json({
        success: false,
        message: "You have already uploaded a resume",
      });
    }

    currentStep = "Uploading file to Cloudinary";

    console.log("Uploading to Cloudinary...");

    uploadedFile = await uploadToCloudinary(req.file.buffer);

    console.log("Cloudinary upload successful");

    currentStep = "Saving resume in MongoDB";

    user.resume = {
      url: uploadedFile.secure_url,
      publicId: uploadedFile.public_id,
      originalName: req.file.originalname,
      uploadedAt: new Date(),
    };

    await user.save();

    console.log("Resume saved successfully");

    return res.status(201).json({
      success: true,
      message: "Resume uploaded successfully",
      resume: user.resume,
    });

  } catch (error) {
    console.error("Resume upload failed at:", currentStep);
    console.error("Actual error:", error);
    console.error("Error message:", error.message);

    // Clean up uploaded file if MongoDB save fails
    if (uploadedFile?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploadedFile.public_id, {
          resource_type: "raw",
        });
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError.message);
      }
    }

    return res.status(500).json({
      success: false,
      message: `Resume upload failed at: ${currentStep}`,
      error: error.message,
    });
  }
};
