# HireSmart – Full Stack Job Portal

<p align="center">
  <b>A Smart Recruitment Platform Connecting Candidates and Recruiters</b>
</p>

HireSmart is a full-stack job portal application designed to simplify the recruitment process. It connects job seekers with recruiters through a centralized platform.

Candidates can explore job opportunities, create profiles, and apply for positions. Recruiters can manage job openings and applications.

The project is developed using Java, Spring Boot, React.js, and PostgreSQL.

---

## 1. Project Overview

**Project Name:** HireSmart – Full Stack Job Portal

**Project Type:** Full Stack Web Application

**Main Objective:**
To develop an online recruitment platform that makes job searching and hiring easier, faster, and more organized.

### Main Modules

- Candidate Module
- Recruiter Module
- Authentication and Authorization
- Job Management
- Job Application Management
- Candidate Profile Management
- AI-Powered Job Matching (planned/subject to implementation)

## 2. Technologies Used

### Frontend

| Technology | Purpose |
|---|---|
| React.js 19 | User Interface |
| Vite | Development Server |
| Axios | API Communication |
| React Router | Page Navigation |
| Lucide React | Icons |
| React Hot Toast | Notifications |

### Backend

| Technology | Purpose |
|---|---|
| Java 17 | Programming Language |
| Spring Boot 4.0.1 | Backend Framework |
| Spring Data JPA | Database Operations |
| Spring Security | Application Security |
| Hibernate | ORM |
| Maven | Dependency Management |
| REST API | Frontend and Backend Communication |

### Database

- PostgreSQL

### Development Tools

- IntelliJ IDEA / Spring Tool Suite
- Visual Studio Code
- Postman
- pgAdmin
- Git and GitHub

## 3. Project Architecture

```text
HireSmart-FullStack/
│
├── HireSmart-Backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── HireSmart-Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

*The exact internal package structure can be expanded based on the implementation.*

## 4. Application Workflow

### Candidate Workflow

1. Candidate opens the HireSmart application.
2. Candidate registers an account.
3. Candidate logs in.
4. Candidate creates or updates their profile.
5. Candidate explores available jobs.
6. Candidate views job details.
7. Candidate applies for a suitable job.
8. Candidate can track their application status, if application tracking is enabled.

### Recruiter Workflow

1. Recruiter opens the application.
2. Recruiter registers or logs in.
3. Recruiter accesses the recruiter dashboard.
4. Recruiter creates a job opening.
5. Recruiter publishes the job.
6. Recruiter views received applications.
7. Recruiter reviews candidate details.
8. Recruiter manages application status.

## 5. System Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Open HireSmart]
    B --> C{Existing Account?}
    C -->|No| D[Register Account]
    C -->|Yes| E[Login]
    D --> E
    E --> F{Authentication Valid?}
    F -->|No| E
    F -->|Yes| G{Select User Role}
    G -->|Candidate| H[Candidate Dashboard]
    G -->|Recruiter| I[Recruiter Dashboard]

    H --> J[Create or Update Profile]
    J --> K[Explore Jobs]
    K --> L[View Job Details]
    L --> M[Apply for Job]
    M --> N[Application Management]

    I --> O[Create Job Opening]
    O --> P[Publish Job]
    P --> Q[View Applications]
    Q --> R[Review Candidates]
    R --> S[Manage Application Status]

    N --> T([End])
    S --> T
```

## 6. Application Architecture Flowchart

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[React Router]
    C --> D[React Components]
    D --> E[Axios HTTP Request]
    E --> F[Spring Boot REST API]
    F --> G[Spring Security]
    G --> H[Controller Layer]
    H --> I[Service Layer]
    I --> J[Repository Layer]
    J --> K[(PostgreSQL Database)]
    K --> J
    J --> I
    I --> H
    H --> F
    F --> E
    E --> B
    B --> L[Display Response]
```

## 7. Installation and Setup

### Prerequisites

Install the following software before starting:

- Java JDK 17
- Apache Maven
- Node.js and npm
- PostgreSQL
- Git
- VS Code or IntelliJ IDEA

Check the installed versions:

```bash
java -version
mvn -version
node -v
npm -v
```

### Step 1: Clone the Repository

Open the terminal and execute:

```bash
git clone https://github.com/Yasogan117/HireSmart-FullStack.git
```

Navigate into the project:

```bash
cd HireSmart-FullStack
```

### Step 2: Configure PostgreSQL

1. Open PostgreSQL or pgAdmin.
2. Create a database for HireSmart.

Example:

```sql
CREATE DATABASE hiresmart;
```

3. Open the backend configuration file:

`HireSmart-Backend/src/main/resources/application.properties`

4. Configure the database connection using your PostgreSQL username and password.

Example configuration:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hiresmart
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Use the actual configuration required by your backend. Do not commit database passwords to GitHub.

### Step 3: Start the Backend

Open a terminal:

```bash
cd HireSmart-Backend
```

Build the application:

```bash
mvn clean install
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend will start using its configured server port. Spring Boot's default port is 8080 unless changed in the configuration.

### Step 4: Start the Frontend

Open another terminal:

```bash
cd HireSmart-Frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Vite will display the frontend URL in the terminal. Open that URL in your browser.

### Step 5: Connect Frontend and Backend

Make sure:

1. PostgreSQL is running.
2. Spring Boot backend is running.
3. Frontend is running.
4. Axios is configured with the correct backend API base URL.
5. Backend CORS settings allow the frontend origin.
6. Authentication headers and security settings are correctly configured.

---

## 8. Working Conditions

| Component | Required Condition |
|---|---|
| Java | JDK 17 |
| Spring Boot | Version 4.0.1 |
| PostgreSQL | Database server running |
| Maven | Installed and configured |
| Node.js | Installed |
| npm | Dependencies installed |
| Backend | REST API server running |
| Frontend | Vite development server running |

Both frontend and backend must be running for complete application functionality.

## 9. API Documentation

The backend uses REST APIs to communicate with the React frontend.

The following are logical API groups to document with their actual implemented endpoint mappings:

| Module | Purpose |
|---|---|
| Authentication | Registration and login |
| Candidate | Candidate profile operations |
| Recruiter | Recruiter profile operations |
| Jobs | Create, view and manage jobs |
| Applications | Submit and manage applications |

Use Postman to test the implemented API endpoints.

## 10. Testing the Application

Follow these steps to test the application:

1. Start PostgreSQL.
2. Start the Spring Boot backend.
3. Start the React frontend.
4. Open the frontend URL.
5. Register an account.
6. Log in with valid credentials.
7. Check role-based navigation.
8. Test candidate and recruiter features.
9. Verify API responses using Postman.
10. Verify database records using pgAdmin.

## 11. Troubleshooting

**Problem: Database connection failed**

- Check PostgreSQL service.
- Verify database name.
- Verify username and password.
- Check the database connection URL.

**Problem: Backend not starting**

- Check Java version.
- Check Maven dependencies.
- Review application.properties.
- Check the backend console errors.

**Problem: Frontend not starting**

- Check Node.js and npm.
- Run `npm install`.
- Run `npm run dev`.

**Problem: API request failed**

- Confirm backend is running.
- Verify the Axios base URL.
- Check CORS configuration.
- Check Spring Security configuration.
- Inspect browser developer tools.

## 12. Future Enhancements

- AI-based job recommendations.
- Resume upload and parsing.
- Advanced job filtering.
- Email notifications.
- Recruiter analytics dashboard.
- Application status notifications.
- Improved candidate-job matching.

## 13. Author

**Yasogan S.**

Java Full Stack Developer

GitHub: https://github.com/Yasogan117

LinkedIn: https://linkedin.com/in/yasogan-saravanan-a0826b2a6

---

## 14. Conclusion

HireSmart is a full-stack recruitment application developed to simplify the connection between job seekers and recruiters. It combines React.js, Spring Boot, REST APIs, and PostgreSQL to provide a structured recruitment platform.

The project demonstrates frontend development, backend development, database integration, and full-stack application architecture.
