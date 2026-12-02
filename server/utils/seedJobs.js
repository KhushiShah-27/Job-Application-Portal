
import "dotenv/config";
import mongoose from "mongoose";
import Job from "../models/Job.js";

const sampleJobs = [
  {
    title: "MERN Stack Developer Intern",
    company: "Tech Solutions",
    location: "Ahmedabad",
    description:
      "We are looking for a MERN Stack Developer Intern to build and maintain web applications using MongoDB, Express, React and Node.js.",
    requirements: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    employmentType: "Internship",
    experience: "Fresher",
    salary: "10000-15000 INR/month",
    status: "Active",
  },

  {
    title: "Frontend Developer",
    company: "WebCraft Technologies",
    location: "Remote",
    description:
      "Looking for a frontend developer who can create responsive and user-friendly web interfaces.",
    requirements: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
    ],
    employmentType: "Full-time",
    experience: "0-1 years",
    salary: "20000-30000 INR/month",
    status: "Active",
  },

  {
    title: "Backend Developer Intern",
    company: "CodeSphere",
    location: "Ahmedabad",
    description:
      "Join our backend development team to build REST APIs and work with databases and server-side technologies.",
    requirements: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Git",
    ],
    employmentType: "Internship",
    experience: "Fresher",
    salary: "8000-12000 INR/month",
    status: "Active",
  },

  {
    title: "Full Stack Developer",
    company: "InnovateTech",
    location: "Remote",
    description:
      "We are hiring a fresher full-stack developer to work on modern web applications and contribute to both frontend and backend development.",
    requirements: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
    ],
    employmentType: "Full-time",
    experience: "0-1 years",
    salary: "25000-35000 INR/month",
    status: "Active",
  },

  {
    title: "Software Testing Intern",
    company: "QualityWorks",
    location: "Ahmedabad",
    description:
      "Looking for a software testing intern to perform manual testing, API testing and identify application defects.",
    requirements: [
      "Manual Testing",
      "API Testing",
      "Postman",
      "SQL",
      "Software Testing",
    ],
    employmentType: "Internship",
    experience: "Fresher",
    salary: "8000-10000 INR/month",
    status: "Active",
  },

  {
    title: "Junior Data Analyst",
    company: "DataBridge",
    location: "Remote",
    description:
      "Looking for a junior data analyst to analyze datasets, generate reports and support business decisions.",
    requirements: [
      "Python",
      "SQL",
      "Excel",
      "Power BI",
      "Data Visualization",
    ],
    employmentType: "Full-time",
    experience: "Fresher",
    salary: "20000-28000 INR/month",
    status: "Active",
  },
];

const seedJobs = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from environment variables.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected for job seeding.");

    // Upsert jobs using title and company as identifiers.
    // Running the script again will update existing sample jobs
    // instead of inserting duplicate records.
    const operations = sampleJobs.map((job) => ({
      updateOne: {
        filter: {
          title: job.title,
          company: job.company,
        },
        update: {
          $set: job,
        },
        upsert: true,
      },
    }));

    const result = await Job.bulkWrite(operations);

    console.log("Sample jobs seeded successfully.");
    console.log({
      inserted: result.upsertedCount,
      modified: result.modifiedCount,
    });

  } catch (error) {
    console.error("Job Seeding Error:", error);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

seedJobs();
