import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getActiveQuizzes } from '../api/quizService';
import '../styles/Dashboard.css';

function StudentDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const data = await getActiveQuizzes();
      setQuizzes(data);
      setError('');
    } catch (err) {
      setError('Failed to load quizzes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAttemptQuiz = (quizId) => {
    navigate(`/student/quiz/${quizId}/attempt`);
  };

  const handleViewResults = () => {
    navigate('/student/results');
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="navbar">
        <h2>Quiz Management System</h2>
        <div className="navbar-right">
          <div className="user-info">
            <div className="user-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: '600' }}>{user?.username}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Student</div>
            </div>
          </div>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Available Quizzes</h1>
          <button onClick={handleViewResults} className="btn-create">
            📊 My Results
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">
            <h3>Loading quizzes...</h3>
          </div>
        ) : quizzes.length === 0 ? (
          <div className="empty-state">
            <h3>No quizzes available</h3>
            <p>There are no active quizzes at the moment. Check back later!</p>
          </div>
        ) : (
          <div className="quiz-grid">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="quiz-card">
                <h3 className="quiz-title">{quiz.title}</h3>
                <p className="quiz-description">{quiz.description}</p>

                <div className="quiz-info">
                  <span>⏱️ {quiz.duration} min</span>
                  <span>📝 {quiz.questionCount} questions</span>
                  <span>🎯 {quiz.totalMarks} marks</span>
                </div>

                <div style={{ marginTop: '10px', padding: '10px', background: '#f0f8ff', borderRadius: '5px' }}>
                  <small style={{ color: '#666' }}>Created by: {quiz.createdByUsername}</small>
                </div>

                <div className="quiz-actions" style={{ marginTop: '15px' }}>
                  <button
                    onClick={() => handleAttemptQuiz(quiz.id)}
                    className="btn-primary"
                    style={{ width: '100%' }}
                  >
                    Start Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;

// C:\Users\Shaikh Bilal\Documents\quiz-frontend
// C:\Users\Shaikh Bilal\Documents\workspace-sts\quiz-management-system