# Student Management System - CRUD Application

A full-stack Student Management System built with Java Spring Boot backend and vanilla JavaScript frontend.

## Features

- ✅ Create new students
- ✅ Read/View all students
- ✅ Update existing students
- ✅ Delete students
- 🎨 Modern and responsive UI
- 🔄 Real-time updates

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- H2 In-Memory Database
- Maven

### Frontend
- HTML5
- CSS3 (with modern styling)
- Vanilla JavaScript
- Fetch API for REST calls

## Project Structure

```
Curd_App/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/student/
│   │   │       ├── StudentManagementApplication.java
│   │   │       ├── model/
│   │   │       │   └── Student.java
│   │   │       ├── repository/
│   │   │       │   └── StudentRepository.java
│   │   │       ├── service/
│   │   │       │   └── StudentService.java
│   │   │       └── controller/
│   │   │           └── StudentController.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── style.css
│   │           └── script.js
├── pom.xml
└── README.md
```

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher (or use the included Maven Wrapper)

## How to Run

**Note:** This project includes a Maven Wrapper (`mvnw`), so you don't need to install Maven globally!

1. **Navigate to the project directory:**
   ```bash
   cd Curd_App
   ```

2. **Build the project (using Maven Wrapper):**
   ```bash
   ./mvnw clean install
   ```
   
   Or if you have Maven installed globally:
   ```bash
   mvn clean install
   ```

3. **Run the application (using Maven Wrapper):**
   ```bash
   ./mvnw spring-boot:run
   ```
   
   Or if you have Maven installed globally:
   ```bash
   mvn spring-boot:run
   ```

4. **Access the application:**
   - Frontend: Open your browser and go to `http://localhost:8080`
   - H2 Console (for database inspection): `http://localhost:8080/h2-console`
     - JDBC URL: `jdbc:h2:mem:studentdb`
     - Username: `sa`
     - Password: (leave empty)

## API Endpoints

### Base URL: `http://localhost:8080/api/students`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

### Example API Request (Create Student)

```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "course": "Computer Science",
    "age": 22
  }'
```

## Student Model

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "course": "Computer Science",
  "age": 22
}
```

## Features in Detail

### Create Student
- Fill in the form with student details
- Click "Add Student" button
- Student will be added to the database

### View Students
- All students are displayed in a table format
- Automatically loaded when the page opens

### Update Student
- Click "Edit" button on any student row
- Form will be populated with student data
- Modify the details and click "Update Student"

### Delete Student
- Click "Delete" button on any student row
- Confirm the deletion
- Student will be removed from the database

## Notes

- The application uses H2 in-memory database, so data will be lost when the application restarts
- Email validation is implemented to prevent duplicate emails
- The frontend is served as static content from Spring Boot
- CORS is enabled for all origins (configured in `application.properties`)

## Troubleshooting

1. **Port 8080 already in use:**
   - Change the port in `application.properties`: `server.port=8081`
   - Update the API URL in `script.js` accordingly

2. **Frontend not loading:**
   - Make sure the static files are in `src/main/resources/static/`
   - Clear browser cache and reload

3. **API calls failing:**
   - Check if the backend server is running
   - Verify the API URL in `script.js` matches your server port
   - Check browser console for errors

## License

This project is open source and available for educational purposes.

