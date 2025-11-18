# 🛠️ Detailed Setup Guide - Online Quiz Management Platform

This guide will walk you through setting up the project from scratch, step by step.

## 📋 Table of Contents

1. [Prerequisites Installation](#prerequisites-installation)
2. [Database Setup](#database-setup)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)

---

## 1. Prerequisites Installation

### 1.1 Install Java Development Kit (JDK) 17+

**Windows:**

1. Download JDK from [Oracle](https://www.oracle.com/java/technologies/downloads/)
2. Run the installer
3. Set JAVA_HOME environment variable:
   - Right-click "This PC" → Properties → Advanced System Settings
   - Environment Variables → New (System Variable)
   - Variable name: `JAVA_HOME`
   - Variable value: `C:\Program Files\Java\jdk-17` (your installation path)
4. Verify installation:

```bash
   java -version
```

**Mac:**

```bash
brew install openjdk@17
```

**Linux:**

```bash
sudo apt update
sudo apt install openjdk-17-jdk
```

---

### 1.2 Install Node.js and npm

**Windows/Mac:**

1. Download from [nodejs.org](https://nodejs.org/)
2. Download LTS version (recommended)
3. Run installer (npm is included)
4. Verify installation:

```bash
   node --version
   npm --version
```

**Linux:**

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

### 1.3 Install MySQL

**Windows:**

1. Download MySQL Installer from [mysql.com](https://dev.mysql.com/downloads/mysql/)
2. Choose "Custom" installation
3. Install MySQL Server 8.0+
4. Set root password during installation (remember this!)
5. Start MySQL service

**Or use XAMPP:**

1. Download from [apachefriends.org](https://www.apachefriends.org/)
2. Install and start MySQL module

**Mac:**

```bash
brew install mysql
brew services start mysql
```

**Linux:**

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
```

---

### 1.4 Install Maven (Optional)

Most IDEs include Maven, but if needed:

**Windows:**

1. Download from [maven.apache.org](https://maven.apache.org/download.cgi)
2. Extract to `C:\Program Files\Apache\maven`
3. Add to PATH environment variable
4. Verify: `mvn --version`

**Mac:**

```bash
brew install maven
```

**Linux:**

```bash
sudo apt install maven
```

---

### 1.5 Install IDE

**For Backend:**

- [Spring Tool Suite (STS)](https://spring.io/tools) - Recommended
- Or [IntelliJ IDEA](https://www.jetbrains.com/idea/download/)
- Or [Eclipse](https://www.eclipse.org/downloads/)

**For Frontend:**

- [VS Code](https://code.visualstudio.com/) - Recommended

---

## 2. Database Setup

### 2.1 Start MySQL

**Windows (XAMPP):**

- Open XAMPP Control Panel
- Click "Start" next to MySQL

**Windows (MySQL Service):**

```bash
net start MySQL80
```

**Mac/Linux:**

```bash
sudo systemctl start mysql
```

---

### 2.2 Create Database

**Option 1: Using MySQL Workbench**

1. Open MySQL Workbench
2. Connect to localhost
3. Click "Create Schema" button
4. Name: `quiz_app`
5. Click Apply

**Option 2: Using Command Line**

```bash
mysql -u root -p
```

Enter your password, then:

```sql
CREATE DATABASE quiz_app;
SHOW DATABASES;
EXIT;
```

---

## 3. Backend Setup

### 3.1 Clone Repository

```bash
git clone https://github.com/BilalShaikh2003/Fullstack-Quiz-App.git
cd Fullstack-Quiz-App
```

---

### 3.2 Configure Database Connection

1. Navigate to:

```
   backend/src/main/resources/application.properties
```

2. Update these lines with YOUR credentials:

```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
```

3. If MySQL runs on different port, update:

```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/quiz_app
```

Change `3306` to your MySQL port if different.

---

### 3.3 Import Project in IDE

**Using Spring Tool Suite (STS):**

1. Open STS
2. File → Import → Maven → Existing Maven Projects
3. Browse to `backend` folder
4. Select `pom.xml`
5. Click Finish
6. Wait for Maven to download dependencies (2-5 minutes)

**Using IntelliJ IDEA:**

1. Open IntelliJ
2. File → Open
3. Select `backend` folder
4. Click OK
5. Trust the project
6. Wait for Maven sync

---

### 3.4 Run Backend

**In STS:**

1. Right-click on project
2. Run As → Spring Boot App
3. Wait for console message: `Started QuizManagementSystemApplication in X seconds`

**In IntelliJ:**

1. Find `QuizManagementSystemApplication.java`
2. Right-click → Run

**Or use Maven command:**

```bash
cd backend
mvn spring-boot:run
```

---

### 3.5 Verify Backend is Running

Open browser: `http://localhost:8080`

You should see a Whitelabel Error Page (this is normal - means server is running!)

---

## 4. Frontend Setup

### 4.1 Install Dependencies

```bash
cd frontend
npm install
```

This will install all packages listed in `package.json` (takes 2-5 minutes)

---

### 4.2 Verify Configuration

Check `frontend/src/api/axios.js`:

```javascript
const API_BASE_URL = "http://localhost:8080/api";
```

Make sure this matches your backend URL.

---

### 4.3 Run Frontend

```bash
npm run dev
```

You should see:

```
VITE v5.0.0  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

---

### 4.4 Access Application

Open browser: `http://localhost:5173`

You should see the Login page!

---

## 5. Running the Application

### 5.1 Keep Both Servers Running

You need **TWO terminals/command prompts**:

**Terminal 1 - Backend:**

```bash
cd backend
mvn spring-boot:run
```

Runs at: `http://localhost:8080`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Runs at: `http://localhost:5173`

**Do NOT close either terminal while using the app!**

---

### 5.2 First Time Usage

1. **Register as Teacher:**

   - Click "Register here"
   - Fill form
   - Select role: **Teacher**
   - Click Register

2. **Login as Teacher:**

   - Enter credentials
   - You'll be redirected to Teacher Dashboard

3. **Create a Quiz:**

   - Click "Create New Quiz"
   - Fill quiz details
   - Click "Create Quiz"

4. **Add Questions:**

   - Click "Manage Questions" on your quiz
   - Click "Add Question"
   - Fill question details with 4 options
   - Select correct option
   - Click "Add Question"
   - Add at least 3-5 questions

5. **Activate Quiz:**

   - Go back to dashboard
   - Make sure quiz status is "Active" (green)
   - If not, click "Activate"

6. **Test as Student:**
   - Logout
   - Register new user with role: **Student**
   - Login as student
   - You'll see the active quiz
   - Click "Start Quiz"
   - Answer questions
   - Click "Submit Quiz"
   - View your score!

**Happy Coding! 🚀**

If you found this helpful, please ⭐ star the repository!

```

```
