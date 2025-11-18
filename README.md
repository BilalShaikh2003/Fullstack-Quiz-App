# 🎓 Online Quiz Management Platform

A full-stack web application for creating, managing, and attempting quizzes with role-based access control. Built with Spring Boot (Backend) and React.js (Frontend).

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)

[![Java](https://img.shields.io/badge/Java-17+-orange.svg)](https://www.oracle.com/java/technologies/downloads/)

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen.svg)](https://spring.io/projects/spring-boot)

[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)

[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)](https://www.mysql.com/)

## ✨ Features

### 👨‍🏫 Teacher Features

- ✅ Create and manage quizzes
- ✅ Add/Edit/Delete questions with multiple choice options
- ✅ Activate/Deactivate quizzes
- ✅ View student results and performance analytics
- ✅ Real-time quiz statistics (average, highest, lowest scores)

### 👨‍🎓 Student Features

- ✅ Browse available active quizzes
- ✅ Attempt quizzes with countdown timer
- ✅ Auto-submit when time expires
- ✅ Instant score calculation
- ✅ View detailed results history
- ✅ Performance feedback (Excellent/Good/Keep Practicing)

### 🔐 Security Features

- ✅ JWT-based authentication
- ✅ Role-based access control (Teacher/Student)
- ✅ Password encryption with BCrypt
- ✅ Protected API endpoints
- ✅ Token expiration handling
- ✅ Secure session management

## 🛠️ Tech Stack

### Backend

- **Framework:** Spring Boot 3.x
- **Language:** Java 17+
- **Security:** Spring Security + JWT
- **Database:** MySQL 8.0
- **ORM:** Spring Data JPA (Hibernate)
- **Build Tool:** Maven
- **API:** RESTful API

### Frontend

- **Framework:** React.js 18+
- **Build Tool:** Vite
- **Language:** JavaScript (ES6+)
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Styling:** CSS3 (Custom)
- **State Management:** Context API

### Development Tools

- **IDE:** Spring Tool Suite (Backend), VS Code (Frontend)
- **API Testing:** Postman
- **Version Control:** Git & GitHub
- **Database Tool:** MySQL Workbench

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Java Development Kit (JDK) 17+**

  - Download: [Oracle JDK](https://www.oracle.com/java/technologies/downloads/)
  - Verify: `java -version`

- **Node.js 16+ and npm**

  - Download: [Node.js](https://nodejs.org/)
  - Verify: `node --version` and `npm --version`

- **MySQL 8.0+**

  - Download: [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)
  - Or use XAMPP

- **Maven** (usually included with IDE)

  - Verify: `mvn --version`

- **Git**
  - Download: [Git](https://git-scm.com/downloads)
  - Verify: `git --version`

### Installation

Detailed step-by-step instructions are available in [SETUP.md](SETUP.md)

#### Quick Start

1. **Clone the repository**

```bash
   git clone https://github.com/BilalShaikh2003/Fullstack-Quiz-App.git
   cd Fullstack-Quiz-App
```

2. **Setup Database**

```sql
   CREATE DATABASE quiz_app;
```

3. **Configure Backend**
   - Navigate to `backend/src/main/resources/application.properties`
   - Update database credentials:

```properties
     spring.datasource.username=root
     spring.datasource.password=YOUR_DB_PASSWORD
```

4. **Run Backend**

```bash
   cd backend
   mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

5. **Run Frontend**

```bash
   cd frontend
   npm install
   npm run dev
```

Frontend runs at: `http://localhost:5173`

6. **Access Application**
   - Open browser: `http://localhost:5173`
   - Register as Teacher or Student
   - Start creating/attempting quizzes!

## 📁 Project Structure

```
Fullstack-Quiz-App/
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/quizapp/
│   │   ├── config/                   # Security & CORS config
│   │   ├── controller/               # REST Controllers
│   │   ├── dto/                      # Data Transfer Objects
│   │   ├── exception/                # Custom Exceptions
│   │   ├── model/                    # JPA Entities
│   │   ├── repository/               # Data Repositories
│   │   ├── security/                 # JWT Filter
│   │   ├── service/                  # Business Logic
│   │   └── util/                     # Utility Classes
│   ├── src/main/resources/
│   │   └── application.properties    # App Configuration
│   └── pom.xml                       # Maven Dependencies
│
├── frontend/                         # React Frontend
│   ├── src/
│   │   ├── api/                      # API Service Layer
│   │   ├── components/               # Reusable Components
│   │   ├── context/                  # Context API (Auth)
│   │   ├── pages/                    # Page Components
│   │   ├── styles/                   # CSS Files
│   │   ├── App.jsx                   # Main App Component
│   │   └── main.jsx                  # Entry Point
│   ├── package.json                  # npm Dependencies
│   └── vite.config.js                # Vite Configuration
│
├── screenshots/                      # Application Screenshots
├── .gitignore                        # Git Ignore File
├── LICENSE                           # MIT License
├── README.md                         # This File
├── SETUP.md                          # Detailed Setup Guide
└── API_DOCUMENTATION.md              # API Reference
```

## 🎯 Key Features Explained

### Authentication Flow

1. User registers with username, email, password, and role
2. Password encrypted with BCrypt before storing
3. User logs in with credentials
4. Backend generates JWT token (valid 24 hours)
5. Frontend stores token in localStorage
6. Token sent with every API request in Authorization header
7. Backend validates token on each request

### Quiz Creation & Management

1. Teacher creates quiz with title, description, duration, marks
2. Teacher adds multiple-choice questions (A/B/C/D options)
3. Teacher marks correct answer for each question
4. Quiz can be activated/deactivated anytime
5. Only active quizzes visible to students

### Quiz Attempt Flow

1. Student browses active quizzes
2. Clicks "Start Quiz" → Timer begins
3. Answers questions (radio button selection)
4. Submits quiz or auto-submits when time expires
5. Backend calculates score by comparing answers
6. Immediate result display with percentage
7. Result stored in database
8. Student cannot attempt same quiz twice

### Score Calculation

```java
for each question {
    if (submittedAnswer == correctAnswer) {
        score += questionMarks;
        correctCount++;
    }
}
percentage = (score / totalMarks) * 100;
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👤 Contact

**Shaikh Bilal**

- GitHub: https://github.com/BilalShaikh2003
- Email: sbilal8286@gmail.com
- LinkedIn: https://www.linkedin.com/in/bilal-shaikh-3219b4285/

## 🙏 Acknowledgments

- Spring Boot Documentation
- React.js Documentation
- JWT.io for token debugging
- MySQL Community
- Stack Overflow Community

## 📈 Future Enhancements

- [ ] Question bank for reusing questions
- [ ] Export results to PDF/Excel
- [ ] Email notifications
- [ ] Leaderboard system
- [ ] Dark mode theme
- [ ] Mobile responsive improvements
- [ ] Admin panel
- [ ] Timed questions (individual question timer)
- [ ] Image support in questions
- [ ] Multiple quiz attempts with best score tracking

---

⭐ **If you found this project helpful, please give it a star!**
