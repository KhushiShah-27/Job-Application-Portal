# Job Application Portal

A REST API-based Job Application Portal built using Node.js, Express.js and MongoDB.

The application allows candidates to register, log in, upload their resumes, browse available job opportunities and apply for jobs. Candidates can also view their submitted applications and track their application status.

The backend provides secure authentication using JWT, resume storage using Cloudinary and database management using MongoDB.

## Features

### Authentication
- Candidate registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.

### Resume Management
- Upload resume in PDF, DOC or DOCX format.
- Resume storage using Cloudinary.
- Maximum file size of 5 MB.
- One resume per candidate.

### Job Management
- View all active job opportunities.
- View individual job details.
- Search jobs by title, company or location.
- Pagination support.

### Job Applications
- Apply for available jobs using the uploaded resume.
- Add an optional cover letter.
- Prevent duplicate applications.
- View all submitted applications.
- View individual application details.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Multer | File upload handling |
| Cloudinary | Resume storage |
| Postman | API testing |
| Git & GitHub | Version control |

## Project Structure
Job Application Portal-MERN/
│
├── server/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   └── applicationController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── uploadMiddleware.js
│   │   └── errorhandlingMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── applicationRoutes.js
│   │
│   ├── services/
│   │   └── cloudinaryService.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── seedJobs.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── index.js
│
├── .gitignore
└── README.md

## Installation and Setup

### Prerequisites

- Node.js installed
- MongoDB installed locally or a MongoDB Atlas account
- Cloudinary account
- Postman installed

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Navigate to the backend folder

cd server

### 3. Install dependencies

npm install

### 4. Configure environment variables

Create a `.env` file in the backend root directory.

Add the required environment variables.

### 5. Seed sample jobs

npm run seed

### 6. Start the development server

npm run dev

The server will run at:

http://localhost:5000

## Postman Collection

The Postman collection is included in the root directory.

File: `Job-Application-Portal.postman_collection.json`

### Import Instructions

1. Download the Postman collection JSON file.
2. Open Postman.
3. Click Import.
4. Select the downloaded JSON file.
5. Import the collection.
6. Configure the base URL and JWT token.
7. Start testing the APIs.
