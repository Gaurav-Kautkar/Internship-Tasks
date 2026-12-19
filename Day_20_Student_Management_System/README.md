# Student Management System

A full-stack Student Management System built with **React**, **Spring Boot**, and **PostgreSQL**. The application allows users to create, view, update, and delete student records through a web interface connected to a REST API.

## Features

- Add a new student
- View all registered students
- View an individual student by ID
- Update student details
- Delete a student
- React frontend connected to the backend using Axios
- PostgreSQL database persistence
- Responsive frontend layout

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Axios
- CSS

### Backend
- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Maven

### Database
- PostgreSQL

## Project Structure

```text
Day_20_Student_Management_System/
├── student-management/             # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/technosignia/student_management/
│   │       │   ├── controller/
│   │       │   ├── entity/
│   │       │   ├── repository/
│   │       │   ├── service/
│   │       │   └── StudentManagementApplication.java
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   └── mvnw
│
├── frontend/                       # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Prerequisites

Install the following before running the project:

- Java Development Kit (JDK) 21
- Node.js and npm
- PostgreSQL
- Git (optional, for version control)

## Database Configuration

1. Open PostgreSQL using pgAdmin or the PostgreSQL command line.
2. Create a database named:

```sql
CREATE DATABASE student_management_db;
```

3. Open `student-management/src/main/resources/application.properties`.
4. Configure the PostgreSQL username and password for your local environment:

```properties
spring.application.name=student-management
spring.datasource.url=jdbc:postgresql://localhost:5432/student_management_db
spring.datasource.username=postgres
spring.datasource.password=YOUR_POSTGRES_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

Replace `YOUR_POSTGRES_PASSWORD` with your local PostgreSQL password. Do not commit real passwords or other secrets to GitHub.

Hibernate creates or updates the student table based on the JPA entity when the application starts.

## Run the Backend

Open a terminal in the `student-management` directory:

```powershell
cd student-management
.\mvnw.cmd spring-boot:run
```

The backend starts at:

```text
http://localhost:8080
```

## Run the Frontend

Open a second terminal in the `frontend` directory:

```powershell
cd frontend
npm install
npm run dev
```

Vite displays the local development URL, normally:

```text
http://localhost:5173
```

Open that URL in your browser. Keep both the backend and frontend terminals running while using the application.

## REST API Endpoints

Base URL: `http://localhost:8080/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/{id}` | Update an existing student |
| DELETE | `/api/students/{id}` | Delete a student |

### Example: Create a Student

Send a `POST` request to `http://localhost:8080/api/students` with JSON body:

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "course": "MCA AI",
  "age": 23
}
```

## Frontend and Backend Connection

The React application uses Axios to send HTTP requests to the Spring Boot REST API. The backend exposes the API at `http://localhost:8080/api/students`.

The controller allows requests from the Vite development origin `http://localhost:5173` using Spring's `@CrossOrigin` configuration.

## Testing

The REST API endpoints can be tested using Postman. The frontend can also be used to test the student create, read, update, and delete workflows.

## Learning Outcomes

This project demonstrates:

- Building REST APIs with Spring Boot
- Creating layered backend architecture using Controller, Service, Repository, and Entity
- Connecting Spring Data JPA to PostgreSQL
- Building reusable React components
- Managing form data with React Hooks
- Integrating frontend and backend using Axios
- Implementing CRUD operations in a full-stack application

## Author

**Gaurav Kautkar**

Developed as part of the TechnoSignia internship learning tasks.
