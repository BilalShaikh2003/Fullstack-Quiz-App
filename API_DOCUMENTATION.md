# 📚 API Documentation - Online Quiz Management Platform

Complete REST API reference for the Quiz Management System.

## Base URL

```
http://localhost:8080/api
```

## Authentication

All protected endpoints require JWT token in header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /auth/register`

**Access:** Public

**Request Body:**

```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "role": "TEACHER" | "STUDENT"
}
```

**Validations:**

- username: 3-50 characters, required
- email: valid email format, required
- password: minimum 6 characters, required
- role: must be either TEACHER or STUDENT

**Success Response (200 OK):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "john_teacher",
  "email": "john@example.com",
  "role": "TEACHER"
}
```

**Error Responses:**

```json
// 400 Bad Request - Username exists
{
  "success": false,
  "message": "Username already exists"
}

// 400 Bad Request - Validation error
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Input validation failed",
  "path": "/api/auth/register",
  "validationErrors": {
    "username": "Username is required",
    "email": "Email should be valid"
  }
}
```

---

### 2. Login User

**Endpoint:** `POST /auth/login`

**Access:** Public

**Request Body:**

```json
{
  "username": "string",
  "password": "string"
}
```

In postman after login we get below response, remember to add token in header with authentication key and value the token generated followed by "Bearer_Your-token".

**Success Response (200 OK):**

````json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "john_teacher",
  "email": "john@example.com",
"role": "TEACHER"
}

**Error Responses:**
```json
// 401 Unauthorized - Invalid credentials
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid username or password",
  "path": "/api/auth/login"
}
````

---

## 👨‍🏫 Teacher Endpoints

All teacher endpoints require:

- `Authorization: Bearer <token>`
- User role: `TEACHER`

### 1. Create Quiz

**Endpoint:** `POST /teacher/quiz`

**Access:** TEACHER only

**Request Body:**

```json
{
  "title": "Java Basics Quiz",
  "description": "Test your Java fundamentals",
  "duration": 30,
  "totalMarks": 100,
  "active": true
}
```

**Validations:**

- title: required, max 200 characters
- description: optional, max 1000 characters
- duration: required, minimum 1 minute
- totalMarks: required, minimum 1
- active: optional, default true

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Quiz created successfully",
  "data": {
    "id": 1,
    "title": "Java Basics Quiz",
    "description": "Test your Java fundamentals",
    "duration": 30,
    "totalMarks": 100,
    "active": true,
    "createdAt": "2025-11-18T10:30:00",
    "createdByUsername": "john_teacher",
    "questionCount": 0
  }
}
```

---

### 2. Get All My Quizzes

**Endpoint:** `GET /teacher/quiz`

**Access:** TEACHER only

**Success Response (200 OK):**

```json
[
  {
    "id": 1,
    "title": "Java Basics Quiz",
    "description": "Test your Java fundamentals",
    "duration": 30,
    "totalMarks": 100,
    "active": true,
    "createdAt": "2025-11-18T10:30:00",
    "createdByUsername": "john_teacher",
    "questionCount": 5
  },
  {
    "id": 2,
    "title": "Spring Boot Advanced",
    "description": "Advanced Spring Boot concepts",
    "duration": 45,
    "totalMarks": 150,
    "active": false,
    "createdAt": "2025-11-18T11:00:00",
    "createdByUsername": "john_teacher",
    "questionCount": 10
  }
]
```

---

### 3. Get Quiz by ID

**Endpoint:** `GET /teacher/quiz/{id}`

**Access:** TEACHER only

**Path Parameter:**

- `id` (Long) - Quiz ID

**Success Response (200 OK):**

```json
{
  "id": 1,
  "title": "Java Basics Quiz",
  "description": "Test your Java fundamentals",
  "duration": 30,
  "totalMarks": 100,
  "active": true,
  "createdAt": "2025-11-18T10:30:00",
  "createdByUsername": "john_teacher",
  "questionCount": 5
}
```

**Error Response:**

```json
// 404 Not Found
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Quiz not found with id: '999'",
  "path": "/api/teacher/quiz/999"
}
```

---

### 4. Update Quiz

**Endpoint:** `PUT /teacher/quiz/{id}`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `id` (Long) - Quiz ID

**Request Body:**

```json
{
  "title": "Java Basics Quiz - Updated",
  "description": "Comprehensive Java fundamentals test",
  "duration": 40,
  "totalMarks": 120,
  "active": true
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Quiz updated successfully",
  "data": {
    "id": 1,
    "title": "Java Basics Quiz - Updated",
    "description": "Comprehensive Java fundamentals test",
    "duration": 40,
    "totalMarks": 120,
    "active": true,
    "createdAt": "2025-11-18T10:30:00",
    "createdByUsername": "john_teacher",
    "questionCount": 5
  }
}
```

**Error Response:**

```json
// 403 Forbidden - Not quiz owner
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 403,
  "error": "Forbidden",
  "message": "You don't have permission to update this quiz",
  "path": "/api/teacher/quiz/1"
}
```

---

### 5. Delete Quiz

**Endpoint:** `DELETE /teacher/quiz/{id}`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `id` (Long) - Quiz ID

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Quiz deleted successfully",
  "data": null
}
```

**Note:** Deleting a quiz also deletes all associated questions and results (cascade delete).

---

### 6. Toggle Quiz Status

**Endpoint:** `PATCH /teacher/quiz/{id}/toggle`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `id` (Long) - Quiz ID

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Quiz status updated",
  "data": {
    "id": 1,
    "title": "Java Basics Quiz",
    "active": false,
    "...": "..."
  }
}
```

---

### 7. Add Question to Quiz

**Endpoint:** `POST /teacher/quiz/{quizId}/question`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `quizId` (Long) - Quiz ID

**Request Body:**

```json
{
  "questionText": "What is the default value of a boolean variable in Java?",
  "optionA": "true",
  "optionB": "false",
  "optionC": "null",
  "optionD": "0",
  "correctOption": "B",
  "marks": 5
}
```

**Validations:**

- questionText: required, max 1000 characters
- optionA/B/C/D: required, max 500 characters each
- correctOption: required, must be A, B, C, or D
- marks: optional, default 1, minimum 1

**Success Response (201 Created):**

```json
{
  "success": true,
  "message": "Question added successfully",
  "data": {
    "id": 1,
    "questionText": "What is the default value of a boolean variable in Java?",
    "optionA": "true",
    "optionB": "false",
    "optionC": "null",
    "optionD": "0",
    "correctOption": "B",
    "marks": 5
  }
}
```

---

### 8. Get Questions for Quiz (with answers)

**Endpoint:** `GET /teacher/quiz/{quizId}/questions`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `quizId` (Long) - Quiz ID

**Success Response (200 OK):**

```json
[
  {
    "id": 1,
    "questionText": "What is the default value of a boolean variable in Java?",
    "optionA": "true",
    "optionB": "false",
    "optionC": "null",
    "optionD": "0",
    "correctOption": "B",
    "marks": 5
  },
  {
    "id": 2,
    "questionText": "Which keyword is used for inheritance in Java?",
    "optionA": "implements",
    "optionB": "inherits",
    "optionC": "extends",
    "optionD": "super",
    "correctOption": "C",
    "marks": 5
  }
]
```

**Note:** Teachers see the `correctOption` field.

---

### 9. Update Question

**Endpoint:** `PUT /teacher/question/{id}`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `id` (Long) - Question ID

**Request Body:**

```json
{
  "questionText": "What is the default value of a boolean variable in Java? (Updated)",
  "optionA": "true",
  "optionB": "false",
  "optionC": "null",
  "optionD": "undefined",
  "correctOption": "B",
  "marks": 10
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Question updated successfully",
  "data": {
    "id": 1,
    "questionText": "What is the default value of a boolean variable in Java? (Updated)",
    "optionA": "true",
    "optionB": "false",
    "optionC": "null",
    "optionD": "undefined",
    "correctOption": "B",
    "marks": 10
  }
}
```

---

### 10. Delete Question

**Endpoint:** `DELETE /teacher/question/{id}`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `id` (Long) - Question ID

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Question deleted successfully",
  "data": null
}
```

---

### 11. Get Quiz Results

**Endpoint:** `GET /teacher/quiz/{quizId}/results`

**Access:** TEACHER only (must be quiz owner)

**Path Parameter:**

- `quizId` (Long) - Quiz ID

**Success Response (200 OK):**

```json
[
  {
    "id": 1,
    "score": 85,
    "totalMarks": 100,
    "totalQuestions": 20,
    "correctAnswers": 17,
    "percentage": 85.0,
    "attemptedAt": "2025-11-18T14:30:00",
    "quizTitle": "Java Basics Quiz",
    "studentUsername": "alice_student"
  },
  {
    "id": 2,
    "score": 60,
    "totalMarks": 100,
    "totalQuestions": 20,
    "correctAnswers": 12,
    "percentage": 60.0,
    "attemptedAt": "2025-11-18T15:00:00",
    "quizTitle": "Java Basics Quiz",
    "studentUsername": "bob_student"
  }
]
```

---

## 👨‍🎓 Student Endpoints

All student endpoints require:

- `Authorization: Bearer <token>`
- User role: `STUDENT`

### 1. Get All Active Quizzes

**Endpoint:** `GET /student/quizzes`

**Access:** STUDENT only

**Success Response (200 OK):**

```json
[
  {
    "id": 1,
    "title": "Java Basics Quiz",
    "description": "Test your Java fundamentals",
    "duration": 30,
    "totalMarks": 100,
    "active": true,
    "createdAt": "2025-11-18T10:30:00",
    "createdByUsername": "john_teacher",
    "questionCount": 20
  }
]
```

**Note:** Only shows quizzes where `active = true`.

---

### 2. Get Quiz Details

**Endpoint:** `GET /student/quiz/{id}`

**Access:** STUDENT only

**Path Parameter:**

- `id` (Long) - Quiz ID

**Success Response (200 OK):**

```json
{
  "id": 1,
  "title": "Java Basics Quiz",
  "description": "Test your Java fundamentals",
  "duration": 30,
  "totalMarks": 100,
  "active": true,
  "createdAt": "2025-11-18T10:30:00",
  "createdByUsername": "john_teacher",
  "questionCount": 20
}
```

**Error Response:**

```json
// 403 Forbidden - Quiz is inactive
{
  "success": false,
  "message": "This quiz is not active"
}
```

---

### 3. Get Quiz Questions (without answers)

**Endpoint:** `GET /student/quiz/{id}/questions`

**Access:** STUDENT only

**Path Parameter:**

- `id` (Long) - Quiz ID

**Success Response (200 OK):**

```json
[
  {
    "id": 1,
    "questionText": "What is the default value of a boolean variable in Java?",
    "optionA": "true",
    "optionB": "false",
    "optionC": "null",
    "optionD": "0",
    "marks": 5
  },
  {
    "id": 2,
    "questionText": "Which keyword is used for inheritance in Java?",
    "optionA": "implements",
    "optionB": "inherits",
    "optionC": "extends",
    "optionD": "super",
    "marks": 5
  }
]
```

**Important:** Students do NOT see the `correctOption` field.

**Error Response:**

```json
// 403 Forbidden - Already attempted
{
  "success": false,
  "message": "You have already attempted this quiz"
}

// 400 Bad Request - No questions
{
  "success": false,
  "message": "This quiz has no questions"
}
```

---

### 4. Submit Quiz

**Endpoint:** `POST /student/quiz/submit`

**Access:** STUDENT only

**Request Body:**

```json
{
  "quizId": 1,
  "answers": {
    "1": "B",
    "2": "C",
    "3": "A",
    "4": "D"
  }
}
```

**Format:**

- `quizId`: ID of the quiz being submitted
- `answers`: Map of question ID to selected option (A/B/C/D)

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Quiz submitted successfully",
  "data": {
    "id": 1,
    "score": 85,
    "totalMarks": 100,
    "totalQuestions": 20,
    "correctAnswers": 17,
    "percentage": 85.0,
    "attemptedAt": "2025-11-18T14:30:00",
    "quizTitle": "Java Basics Quiz",
    "studentUsername": "alice_student"
  }
}
```

**Error Response:**

```json
// 409 Conflict - Already attempted
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 409,
  "error": "Conflict",
  "message": "You have already attempted this quiz",
  "path": "/api/student/quiz/submit"
}

// 400 Bad Request - Quiz inactive
{
  "success": false,
  "message": "This quiz is not active"
}

// 400 Bad Request - Empty answers
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "Input validation failed",
  "validationErrors": {
    "answers": "Answers cannot be empty"
  }
}
```

---

### 5. Get My Results

**Endpoint:** `GET /student/results`

**Access:** STUDENT only

**Success Response (200 OK):**

```json
[
  {
    "id": 1,
    "score": 85,
    "totalMarks": 100,
    "totalQuestions": 20,
    "correctAnswers": 17,
    "percentage": 85.0,
    "attemptedAt": "2025-11-18T14:30:00",
    "quizTitle": "Java Basics Quiz",
    "studentUsername": "alice_student"
  },
  {
    "id": 2,
    "score": 75,
    "totalMarks": 150,
    "totalQuestions": 30,
    "correctAnswers": 23,
    "percentage": 50.0,
    "attemptedAt": "2025-11-18T15:00:00",
    "quizTitle": "Spring Boot Advanced",
    "studentUsername": "alice_student"
  }
]
```

---

### 6. Get Result by ID

**Endpoint:** `GET /student/result/{id}`

**Access:** STUDENT only

**Path Parameter:**

- `id` (Long) - Result ID

**Success Response (200 OK):**

```json
{
  "id": 1,
  "score": 85,
  "totalMarks": 100,
  "totalQuestions": 20,
  "correctAnswers": 17,
  "percentage": 85.0,
  "attemptedAt": "2025-11-18T14:30:00",
  "quizTitle": "Java Basics Quiz",
  "studentUsername": "alice_student"
}
```

---

## 🔒 Common Error Responses

### 401 Unauthorized

```json
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid username or password",
  "path": "/api/auth/login"
}
```

### 403 Forbidden

```json
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 403,
  "error": "Forbidden",
  "message": "You don't have permission to access this resource",
  "path": "/api/teacher/quiz"
}
```

### 404 Not Found

```json
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Quiz not found with id: '999'",
  "path": "/api/teacher/quiz/999"
}
```

### 500 Internal Server Error

```json
{
  "timestamp": "2025-11-18T10:00:00",
  "status": 500,
  "error": "Internal Server Error",
  "message": "An unexpected error occurred",
  "path": "/api/student/quiz/submit"
}
```

---

## 🧪 Testing Examples

---

### Using Postman

1. **Import Collection:** Create a collection named "Quiz API"
2. **Set Environment Variable:**
   - Variable: `baseUrl`
   - Value: `http://localhost:8080/api`
   - Variable: `token`
   - Value: (will be set after login)
3. **Create Requests:** Use `{{baseUrl}}` and `{{token}}` in requests

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- All IDs are Long integers (64-bit)
- All endpoints return JSON
- Date format: `yyyy-MM-dd'T'HH:mm:ss`
- Passwords are encrypted with BCrypt (never returned in responses)
- CORS is enabled for `http://localhost:5173` (React frontend)

---

**Last Updated:** November 2025  
**Version:** 1.0.0  
**Author:** Shaikh Bilal
