import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Teacher Pages
import TeacherDashboard from './pages/TeacherDashboard';
import CreateQuiz from './pages/CreateQuiz';
import ManageQuestions from './pages/ManageQuestions';
import ViewResults from './pages/ViewResults';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import AttemptQuiz from './pages/AttemptQuiz';
import StudentResults from './pages/StudentResults';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Teacher Routes */}
          <Route
            path="/teacher/dashboard"
            element={
              <ProtectedRoute requiredRole="TEACHER">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/create-quiz"
            element={
              <ProtectedRoute requiredRole="TEACHER">
                <CreateQuiz />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/quiz/:quizId/questions"
            element={
              <ProtectedRoute requiredRole="TEACHER">
                <ManageQuestions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/quiz/:quizId/results"
            element={
              <ProtectedRoute requiredRole="TEACHER">
                <ViewResults />
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute requiredRole="STUDENT">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/quiz/:quizId/attempt"
            element={
              <ProtectedRoute requiredRole="STUDENT">
                <AttemptQuiz />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/results"
            element={
              <ProtectedRoute requiredRole="STUDENT">
                <StudentResults />
              </ProtectedRoute>
            }
          />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

