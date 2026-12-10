
# CareerMate AI – AI-Powered Career Assistant

<p align="center">
  <strong>Your AI-powered companion for smarter career preparation.</strong>
</p>

<p align="center">
  <a href="https://career-mate-ai-silk.vercel.app/">Live Demo</a> •
  <a href="https://github.com/nancyrathi074/CareerMate-AI">GitHub Repository</a>
</p>

---

##  About the Project

CareerMate AI is a full-stack career assistance platform designed to help students, fresh graduates, and job seekers prepare for their professional careers.

The platform brings essential career preparation tools together in one place, including AI-powered resume analysis, job matching, interview preparation, and career roadmap planning.

Built using React.js, Java Spring Boot, MongoDB Atlas, and Groq AI, CareerMate AI aims to make career preparation more organized, accessible, and effective.

---
<p align="center">
  <img src="screenshot/demo.gif" width="40%" alt="Demo of the app">
</p>

##  Problem Statement

Students and job seekers often face several challenges while preparing for employment:

- **Resume Optimization:** Creating ATS-friendly resumes that effectively highlight skills and experience.
- **Skill Gap Identification:** Understanding which skills are missing for a desired job role.
- **Job Preparation:** Comparing personal skills with job requirements.
- **Interview Preparation:** Finding relevant questions and preparing for technical and HR interviews.
- **Career Planning:** Identifying the right technologies and learning paths for professional growth.

CareerMate AI addresses these challenges by providing multiple career preparation tools through a centralized platform.

##  Our Solution

CareerMate AI provides an integrated platform where users can:

- Analyze resumes and receive ATS scores.
- Identify strengths, missing skills, and improvement areas.
- Compare job requirements with relevant skills.
- Generate interview practice questions.
- Explore structured career learning roadmaps.
- Access career preparation tools through a centralized dashboard.

---

##  Key Features

### 1. AI-Powered Resume Analyzer
- Upload resumes in PDF and DOCX formats.
- AI-powered resume analysis using Groq API.
- Generate ATS compatibility scores.
- Identify resume strengths.
- Highlight missing or relevant skills.
- Receive actionable improvement suggestions.

### 2. Job Matcher
- Enter or paste a job description.
- Explore job requirements.
- Identify potential skill gaps.

### 3. Interview Preparation
- Enter your target job role.
- Generate role-related interview practice questions.
- Prepare for technical and HR interviews.

### 4. Career Roadmap
- Enter your desired career goal.
- Explore structured learning steps.
- Plan your skill development journey.

### 5. User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using BCrypt.
- Spring Security integration.
- Protected backend endpoints.

### 6. Centralized Dashboard
- Access career preparation tools.
- Navigate between different modules.
- Manage login and logout.

---

##  Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Backend | Java, Spring Boot |
| Database | MongoDB Atlas |
| AI Integration | Groq API |
| Authentication | Spring Security, JWT |
| Password Security | BCrypt |
| API Communication | Axios |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

##  System Architecture

```text
                  USER
                    |
                    v
            React Frontend
               (Vite)
                    |
                    v
             REST API Calls
                    |
                    v
          Java Spring Boot Backend
                    |
             +------+------+
             |             |
             v             v
        MongoDB Atlas    Groq API
             |             |
             v             v
        User Data      AI Resume Analysis
             |
             v
       JWT Authentication
       Spring Security
```

### Application Workflow

1. Users access the CareerMate AI web application.
2. They select the career tool they want to use.
3. The frontend communicates with the backend through REST APIs.
4. The backend processes requests and interacts with MongoDB or Groq AI where required.
5. The results are returned and displayed on the frontend.

---

##  Application Preview

<p align="center">
  <img src="screenshot/demo.gif" width="85%" alt="CareerMate AI Application Demo">
</p>

<!-- Add individual screenshots in the screenshot folder -->

<!--
<p align="center">
  <img src="screenshot/home.png" width="80%" alt="Homepage">
  <br>
  <em>CareerMate AI Homepage</em>
</p>

<p align="center">
  <img src="screenshot/dashboard.png" width="80%" alt="Dashboard">
  <br>
  <em>CareerMate AI Dashboard</em>
</p>

<p align="center">
  <img src="screenshot/resume-analyzer.png" width="80%" alt="Resume Analyzer">
  <br>
  <em>AI Resume Analyzer</em>
</p>
-->

---

##  Live Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

**Live Application:**  
https://career-mate-ai-silk.vercel.app/

**GitHub Repository:**  
https://github.com/nancyrathi074/CareerMate-AI

---

##  Run Locally

Follow these instructions to run CareerMate AI on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Java JDK
- Maven
- MongoDB Atlas account
- Groq API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nancyrathi074/CareerMate-AI.git
cd CareerMate-AI
```

### 2. Setup Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Setup Java Backend

Open another terminal and navigate to the backend directory:

```bash
cd careermate-backend
```

Configure the required environment variables.

### Environment Variables

Create a `.env` file or configure the following variables in your local environment:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |
| `GROQ_API_KEY` | API key for Groq AI |
| `FRONTEND_URL` | Frontend URL for CORS configuration |

Start the backend using Maven Wrapper.

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux / macOS:**

```bash
./mvnw spring-boot:run
```

---

##  Security

CareerMate AI incorporates security mechanisms to protect user authentication and application access.

- JWT-based stateless authentication.
- Password hashing using BCrypt.
- Spring Security authorization.
- Environment-based configuration for sensitive credentials.
- CORS configuration for frontend-backend communication.
- Resume file type and upload size validation.

**Important:** Never commit API keys, passwords, JWT secrets, or other sensitive credentials to the repository.

---

##  Project Modules

| Module | Description |
|---|---|
| Home | Landing page and platform introduction |
| Dashboard | Centralized access to career tools |
| Resume Analyzer | Resume upload and AI-powered analysis |
| Job Matcher | Job description and skill comparison |
| Interview Prep | Interview practice questions |
| Career Roadmap | Career learning and planning |
| Login / Signup | User authentication |

---

##  Future Enhancements

- Personalized AI-generated career roadmaps.
- Advanced resume-based job matching.
- Interactive AI mock interviews with feedback.
- Resume templates and downloadable optimized resumes.
- User profiles and saved resume analysis history.
- Career progress tracking.
- Personalized job recommendations.
- Advanced ATS compatibility analysis.

---

- Project Repository: [CareerMate AI](https://github.com/nancyrathi074/CareerMate-AI)
- Live Project: [CareerMate AI](https://career-mate-ai-silk.vercel.app/)

---

##  License

This project is developed for educational and portfolio purposes.

A formal open-source license can be added if the project is intended for public reuse.

---

<p align="center">
  ⭐ If you find CareerMate AI useful, consider starring this repository!
</p>
