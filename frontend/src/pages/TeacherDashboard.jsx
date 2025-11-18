import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getMyQuizzes, deleteQuiz, toggleQuizStatus } from '../api/quizService';
import '../styles/Dashboard.css';

function TeacherDashboard() {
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
      const data = await getMyQuizzes();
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

  const handleCreateQuiz = () => {
    navigate('/teacher/create-quiz');
  };

  const handleManageQuestions = (quizId) => {
    navigate(`/teacher/quiz/${quizId}/questions`);
  };

  const handleViewResults = (quizId) => {
    navigate(`/teacher/quiz/${quizId}/results`);
  };

  const handleToggleStatus = async (quizId) => {
    try {
      await toggleQuizStatus(quizId);
      fetchQuizzes(); // Refresh list
    } catch (err) {
      alert('Failed to toggle quiz status');
      console.error(err);
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (window.confirm('Are you sure you want to delete this quiz? This will also delete all questions and results.')) {
      try {
        await deleteQuiz(quizId);
        fetchQuizzes(); // Refresh list
      } catch (err) {
        alert('Failed to delete quiz');
        console.error(err);
      }
    }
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
              <div style={{ fontSize: '12px', color: '#666' }}>Teacher</div>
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
          <h1>My Quizzes</h1>
          <button onClick={handleCreateQuiz} className="btn-create">
            + Create New Quiz
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">
            <h3>Loading quizzes...</h3>
          </div>
        ) : quizzes.length === 0 ? (
          <div className="empty-state">
            <h3>No quizzes yet</h3>
            <p>Create your first quiz to get started!</p>
            <button onClick={handleCreateQuiz} className="btn-create" style={{ marginTop: '20px' }}>
              Create Quiz
            </button>
          </div>
        ) : (
          <div className="quiz-grid">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="quiz-card">
                <div className="quiz-header">
                  <h3 className="quiz-title">{quiz.title}</h3>
                  <span className={`quiz-status ${quiz.active ? 'status-active' : 'status-inactive'}`}>
                    {quiz.active ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <p className="quiz-description">{quiz.description}</p>

                <div className="quiz-info">
                  <span>⏱️ {quiz.duration} min</span>
                  <span>📝 {quiz.questionCount} questions</span>
                  <span>🎯 {quiz.totalMarks} marks</span>
                </div>

                <div className="quiz-actions">
                  <button
                    onClick={() => handleManageQuestions(quiz.id)}
                    className="btn-secondary"
                  >
                    Manage Questions
                  </button>
                  <button
                    onClick={() => handleViewResults(quiz.id)}
                    className="btn-success"
                  >
                    View Results
                  </button>
                  <button
                    onClick={() => handleToggleStatus(quiz.id)}
                    className="btn-warning"
                  >
                    {quiz.active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => handleDeleteQuiz(quiz.id)}
                    className="btn-danger"
                  >
                    Delete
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

export default TeacherDashboard;