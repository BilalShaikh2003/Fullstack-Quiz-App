import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getMyResults } from '../api/quizService';
import '../styles/Dashboard.css';

function StudentResults() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const data = await getMyResults();
      setResults(data);
    } catch (err) {
      alert('Failed to load results');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">
          <h3>Loading results...</h3>
        </div>
      </div>
    );
  }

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
          <h1>My Quiz Results</h1>
          <button onClick={() => navigate('/student/dashboard')} className="btn-secondary">
            ← Back to Quizzes
          </button>
        </div>

        {results.length === 0 ? (
          <div className="empty-state">
            <h3>No results yet</h3>
            <p>You haven't attempted any quizzes yet. Start your first quiz!</p>
            <button
              onClick={() => navigate('/student/dashboard')}
              className="btn-create"
              style={{ marginTop: '20px' }}
            >
              Browse Quizzes
            </button>
          </div>
        ) : (
          <div className="quiz-grid">
            {results.map((result) => (
              <div key={result.id} className="quiz-card">
                <h3 className="quiz-title">{result.quizTitle}</h3>

                <div style={{
                  textAlign: 'center',
                  padding: '20px',
                  background: result.percentage >= 80 ? '#d4edda' :
                             result.percentage >= 60 ? '#fff3cd' : '#f8d7da',
                  borderRadius: '10px',
                  margin: '15px 0'
                }}>
                  <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#333' }}>
                    {result.percentage.toFixed(1)}%
                  </div>
                  <div style={{ fontSize: '18px', marginTop: '10px', color: '#666' }}>
                    {result.score} / {result.totalMarks} marks
                  </div>
                </div>

                <div className="quiz-info" style={{ justifyContent: 'center' }}>
                  <span>✅ {result.correctAnswers} correct</span>
                  <span>❌ {result.totalQuestions - result.correctAnswers} wrong</span>
                  <span>📝 {result.totalQuestions} total</span>
                </div>

                <div style={{
                  marginTop: '15px',
                  padding: '10px',
                  background: '#f8f9fa',
                  borderRadius: '5px',
                  textAlign: 'center',
                  fontSize: '14px',
                  color: '#666'
                }}>
                  Attempted on: {new Date(result.attemptedAt).toLocaleString()}
                </div>

                {result.percentage >= 80 && (
                  <div style={{
                    marginTop: '10px',
                    padding: '10px',
                    background: '#d4edda',
                    color: '#155724',
                    borderRadius: '5px',
                    textAlign: 'center',
                    fontWeight: '600'
                  }}>
                    🎉 Excellent Performance!
                  </div>
                )}

                {result.percentage >= 60 && result.percentage < 80 && (
                  <div style={{
                    marginTop: '10px',
                    padding: '10px',
                    background: '#fff3cd',
                    color: '#856404',
                    borderRadius: '5px',
                    textAlign: 'center',
                    fontWeight: '600'
                  }}>
                    👍 Good Job!
                  </div>
                )}

                {result.percentage < 60 && (
                  <div style={{
                    marginTop: '10px',
                    padding: '10px',
                    background: '#f8d7da',
                    color: '#721c24',
                    borderRadius: '5px',
                    textAlign: 'center',
                    fontWeight: '600'
                  }}>
                    💪 Keep Practicing!
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentResults;