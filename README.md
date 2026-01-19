# JobFlix – Job Portal Frontend

JobFlix is a modern job portal frontend application built using **React** and **TypeScript**.  
It provides an intuitive interface for candidates to search jobs, view job details, and apply seamlessly.

This project is designed to work with a **Spring Boot + Oracle Database backend** and follows clean frontend architecture and best practices.

---

## 🚀 Features

- User authentication (Login flow)
- Job search and job listing
- Job details view
- Apply job workflow
- Success confirmation screen
- Modular and scalable component structure
- Responsive UI with Tailwind CSS

---

## 🛠️ Tech Stack

- **React**
- **TypeScript**
- **Tailwind CSS**
- **React Router**
- **Axios**
- **Vite**

---

## 📂 Project Structure

```text
src/
├── app/                # App initialization
├── components/         # Reusable UI components
├── features/           # Feature-based modules
├── pages/
│   └── candidate/
│       ├── Login.tsx
│       ├── Search.tsx
│       └── Success.tsx
├── routes/             # Application routes
├── services/           # API service layer
├── styles/             # Global styles

🔗 Backend Integration

The frontend communicates with a Spring Boot REST API connected to an Oracle XE database.

Backend responsibilities:

    Authentication

    Job management APIs

    Job application APIs

    Database persistence using JPA/Hibernate

⚙️ Environment Setup

Create a .env file in the project root:

VITE_API_BASE_URL=http://localhost:8080/api

    Note: .env files are excluded from GitHub for security reasons.

▶️ Run Locally

npm install
npm run dev

Application runs at:

http://localhost:5173

📸 Screens Implemented

    Login Page

    Job Search Page

    Job Details Page

    Application Success Page

🧠 Key Learnings

    Frontend–backend API integration

    Scalable React project structure

    Environment-based configuration

    Clean separation of concerns

    Real-world job portal workflows

📌 Future Enhancements

    JWT-based authentication

    Role-based access (Admin / Candidate)

    Pagination & filters

    Deployment to cloud (Vercel / Netlify)

👨‍💻 Author

Ujjwal Jha
Frontend Developer | Full Stack Enthusiast

🔗 GitHub: https://github.com/Ujjuanku


---

