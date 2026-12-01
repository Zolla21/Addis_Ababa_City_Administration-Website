# 🏛️ Addis Ababa City Administration Digital Platform

<p align="center">
  <strong>Modern Full-Stack Digital Platform for Public Administration and Citizen Services</strong>
</p>

<p align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge\&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge\&logo=tailwindcss)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge\&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge\&logo=prisma)

</p>

## Administrator account

Set the administrator details directly in your local `.env` file. The seed command hashes the password before storing it in the database:

```

Set a unique password of at least 12 characters in `.env`, then run:

```bash
npm run seed:admin
```

`.env` is ignored by Git and must stay local. The seed command updates the matching administrator account, including its password, so run it only when you intend to synchronize the account with the values in `.env`.

## 📌 Project Overview

The **Addis Ababa City Administration Digital Platform** is a modern full-stack responsive web application designed to provide a structured digital interface for public administration, citizen engagement, institutional information, services, projects, reporting, and administrative management.

The project demonstrates the practical application of:

• Software Engineering
• Business Analysis
• Full Stack Development
• Database Management
• User Interface Design
• Requirements Analysis
• Digital Transformation

The system was developed as a practical institutional software solution with both public-facing and administrative functionality.

---

# 🎯 Project Objectives

The main objectives of the platform are to:

• Provide accessible digital information and services

• Improve access to institutional information

• Organize public services and administrative information

• Support project and report management

• Provide administrative management functionality

• Improve communication between citizens and the administration

• Provide a modern and responsive digital experience

• Demonstrate practical application of software engineering principles

• Connect business requirements with technical implementation

---

# 🏗️ System Architecture

The platform is a full-stack web application built with the Next.js App Router. Public pages and the administration dashboard are rendered by the Next.js application. Route handlers provide the JSON API, and Prisma connects the server-side application to PostgreSQL.

```mermaid
flowchart TB
    Citizen[Citizens and visitors]
    Staff[Authorized administration staff]
    UI[Next.js App Router<br/>Public site and dashboard]
    Components[Reusable React components<br/>Navigation, forms, sections]
    API[Next.js Route Handlers<br/>REST-style JSON endpoints]
    Auth[Authentication and permissions<br/>HttpOnly session cookie]
    Prisma[Prisma Client<br/>PostgreSQL adapter]
    DB[(PostgreSQL database)]
    Mail[Resend email service<br/>Password reset]

    Citizen --> UI
    Staff --> UI
    UI --> Components
    Components --> API
    API --> Auth
    Auth --> Prisma
    API --> Prisma
    Prisma --> DB
    API -. password reset email .-> Mail
```

## Application layers

| Layer | Responsibilities | Main locations |
| --- | --- | --- |
| User interface | Public information pages, service request forms, multilingual content, and staff dashboard | `app/`, `components/` |
| API | Public content/search endpoints and authenticated management endpoints for services, projects, news, reports, users, and contact messages | `app/api/` |
| Authentication and authorization | Password verification, database-backed sessions, session cookies, and role-based permission checks | `lib/auth.ts`, `lib/permissions.ts` |
| Data access | Prisma Client configured with the PostgreSQL adapter | `src/lib/prisma.ts`, `src/generated/` |
| Database | Persistent records and schema migrations | `prisma/schema.prisma`, `prisma/migrations/` |
| Email | Password-reset email delivery | `app/api/forgot-password/route.ts` |

## Main project structure

```text
app/
├── about/                 Institutional information pages
├── api/                   Route handlers for public and staff APIs
├── contact/               Contact and citizen request pages
├── dashboard/             Staff dashboard and management pages
├── login/                 Staff sign-in
├── news/                  News, events, media, and announcements
├── notice/                Notices, tenders, and vacancies
├── request-service/       Citizen service request flow
└── services/              Service directory and service details
components/                Shared React interface components
lib/                       Authentication, permissions, and helpers
prisma/                    Database schema, migrations, and admin seed
src/lib/prisma.ts          Prisma/PostgreSQL client setup
```

## Request and data flow

### Public content and citizen requests

1. A visitor opens a public page or searches for content.
2. The page renders through the Next.js App Router and shared React components.
3. When data is needed, the client calls a public API route handler.
4. The handler queries or updates PostgreSQL through Prisma and returns JSON to the page.
5. Contact and service request submissions are validated and saved as managed records for staff follow-up.

### Staff sign-in and dashboard operations

1. Staff submit their email and password to `POST /api/login`.
2. The server looks up the account, checks that it is active, and verifies the password with bcrypt.
3. On success, the server creates a database session and sets an eight-hour, HttpOnly `city_admin_session` cookie.
4. Protected API routes resolve the session with `getSessionUser()` and check permissions where required.
5. Dashboard pages call management API routes; route handlers apply authorization and use Prisma to read or update PostgreSQL.
6. Logging out removes the server-side session and clears the cookie. Expired or inactive sessions are rejected.

The current roles are `SUPER_ADMIN`, `PROJECT_MANAGER`, `CONTENT_MANAGER`, and `SERVICE_OFFICER`. Permission assignments are defined in `lib/permissions.ts` and enforced by the relevant API handlers.

## Data model

The Prisma schema defines these main records:

- `User`, `Session`, and `PasswordResetToken` for staff accounts and authentication.
- `CitizenService`, `Project`, and `News` for public-facing services, projects, and published content. News and content titles support English, Amharic, and Oromo fields.
- `Report` for report records and status tracking.
- `ContactMessage` for general inquiries and citizen requests, including request type, priority, response details, and assignment metadata.

Schema changes are tracked as SQL migrations under `prisma/migrations/`.

---

# 🔎 Business Analysis Perspective

This project demonstrates the connection between **business requirements and software implementation**.

## Stakeholders

Potential stakeholder groups include:

• Citizens

• City Administration Staff

• Department Administrators

• System Administrators

• Service Users

• Project Management Teams

• Institutional Management

## Business Requirements

The platform addresses requirements such as:

• Providing public information

• Presenting institutional services

• Managing organizational content

• Supporting citizen communication

• Managing projects

• Presenting reports

• Managing administrative users

• Maintaining system configuration

## Functional Requirements

The platform includes functionality for:

• User authentication

• Administrative dashboard

• User management

• Project management

• Reports

• Contact functionality

• System settings

• Public information presentation

• Service information

## Non-Functional Requirements

The system emphasizes:

• Usability

• Responsive design

• Maintainability

• Scalability

• Performance

• Data consistency

• Structured navigation

• Security awareness


# 🔎 Business Analysis Perspective

This project demonstrates the connection between **business requirements and software implementation**.

## Stakeholders

Potential stakeholder groups include:

• Citizens

• City Administration Staff

• Department Administrators

• System Administrators

• Service Users

• Project Management Teams

• Institutional Management

## Business Requirements

The platform addresses requirements such as:

• Providing public information

• Presenting institutional services

• Managing organizational content

• Supporting citizen communication

• Managing projects

• Presenting reports

• Managing administrative users

• Maintaining system configuration

## Functional Requirements

The platform includes functionality for:

• User authentication

• Administrative dashboard

• User management

• Project management

• Reports

• Contact functionality

• System settings

• Public information presentation

• Service information

## Non-Functional Requirements

The system emphasizes:

• Usability

• Responsive design

• Maintainability

• Scalability

• Performance

• Data consistency

• Structured navigation

• Security awareness

---

# 🧩 System Modules

## 🌐 Public Website

• Home

• About

• Services

• Projects

• News and information

• Contact

• Citizen support

## 🔐 Authentication

• Login

• Protected administrative functionality

• User access management

## 📊 Administrative Dashboard

• System overview

• Administrative management

• Information management

• Reports

## 👥 User Management

• User administration

• User information

• Access management

## 🏗️ Project Management

• Project information

• Project presentation

• Administrative project management

## 📈 Reports

• Report presentation

• Administrative information

• Data oriented reporting

## ⚙️ System Settings

• Website configuration

• Contact information

• System configuration

---

# 🖥️ Project Screenshots

## 🏠 Home Page

<p align="center">
  <img src="./public/screenshots/home.png" width="900" alt="Addis Ababa City Administration Home Page">
</p>

The home page provides the main entry point to the platform and presents institutional information, services, projects, and public communication areas.

---

## 🔐 Login Page

<p align="center">
  <img src="./public/screenshots/login.png" width="900" alt="Login Page">
</p>

The login interface provides access to protected administrative functionality.

---

## 📊 Administrative Dashboard

<p align="center">
  <img src="./public/screenshots/dashboard.png" width="900" alt="Administrative Dashboard">
</p>

The dashboard provides an administrative interface for managing and monitoring platform functionality.

---

## 📈 Reports

<p align="center">
  <img src="./public/screenshots/reports.png" width="900" alt="Reports Interface">
</p>

The reports interface provides a structured presentation of administrative information and reporting functionality.

---

## 🏗️ Projects

<p align="center">
  <img src="./public/screenshots/project.png" width="900" alt="Projects Interface">
</p>

The project interface presents institutional projects and related information.

---

## 📞 Contact and Citizen Support

<p align="center">
  <img src="./public/screenshots/contact.png" width="900" alt="Contact Page">
</p>

The contact interface provides a structured communication channel for citizens and visitors.

---

# 🛠️ Technology Stack

## Frontend

• Next.js

• React

• TypeScript

• Tailwind CSS

• HTML

• CSS

## Application Development

• Next.js Full Stack Architecture

• Server Side Application Logic

• API Based Communication

## Database

• PostgreSQL

• Prisma ORM

## Development Tools

• Node.js

• Git

• GitHub

• Visual Studio Code

---

# 🏗️ Software Engineering

The project applies practical software engineering concepts including:

• Requirements Analysis

• System Design

• Software Architecture

• Component-Based Development

• Database Design

• API Development

• Authentication

• Software Testing

• Version Control

• Technical Documentation

• Iterative Development

---

# 🗃️ Database

The application uses **PostgreSQL** as the relational database and **Prisma ORM** for database interaction.

The database layer supports structured institutional and administrative information management.

---

# 🔐 Security Considerations

The application includes protected administrative functionality and authentication mechanisms.

Security considerations include:

• Authentication

• Protected administrative pages

• Access control

• Database access management

• Input validation

• Secure application configuration

---

# 📱 Responsive Design

The platform is designed to provide a consistent experience across:

• Desktop computers

• Laptops

• Tablets

• Mobile devices

The interface uses responsive layouts and reusable components to support different screen sizes.


# 💼 Business Analysis Skills Demonstrated

This project demonstrates practical understanding of:

• Requirements Gathering

• Requirements Analysis

• Functional Requirements

• Non-Functional Requirements

• Stakeholder Identification

• Business Process Understanding

• System Analysis

• User Roles

• System Modules

• Data Requirements

• Reporting Requirements

• Solution Design

• Software Testing

• Quality Assurance

---

# 💻 Technical Skills Demonstrated

### Full Stack Development

• Next.js

• React

• TypeScript

• Node.js

• Responsive Web Development

• API Development

### Database

• PostgreSQL

• Prisma

• Database Design

### Software Engineering

• SDLC

• Requirements Engineering

• Software Testing

• Quality Assurance

• Git

• GitHub

• Agile Development

---

# 🎓 Professional Relevance

This project demonstrates my ability to work across both **technical and analytical responsibilities**.

The development process involves understanding organizational needs, identifying system requirements, designing application functionality, developing the solution, working with databases, testing the system, and documenting the implementation.

This combination reflects my professional interests in:

**Software Engineering + Business Analysis + Data + Artificial Intelligence + Digital Transformation**

---

# 🔮 Future Improvements

Potential future enhancements include:

• Advanced role-based access control

• Online service request management

• Citizen feedback management

• Advanced analytics dashboard

• Notification system

• Multilingual support

• Mobile application integration

• Advanced reporting and visualization

• Enhanced security mechanisms

• Cloud deployment

---

# 👨‍💻 Developer

## Zelalem Fissiha Demssie

**Full Stack Developer | Senior Lecturer | Software Business Analyst | Data Analyst | AI Engineer**

My professional background combines:

• Software Engineering

• Full Stack Development

• Business Analysis

• Artificial Intelligence

• Data Analytics

• Teaching

• Research

• Digital Transformation

---

# 📫 Contact

**Email:** [zelexbest@gmail.com](mailto:zelexbest@gmail.com)

**Location:** Addis Ababa, Ethiopia

**GitHub:** Zolla21

**LinkedIn:** Zelalem Fissiha

---

<p align="center">
  <strong>Building practical digital solutions through software engineering, data, and intelligent technologies.</strong>
</p>

<p align="center">
  🚀 Full Stack Development • 🔎 Business Analysis • 🤖 Artificial Intelligence • 📊 Data Analytics
</p>
