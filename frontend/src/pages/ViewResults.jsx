import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getQuizById } from '../api/quizService';
import { getQuizResults } from '../api/resultService';
import '../styles/Dashboard.css';

function ViewResults() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { quizId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuizAndResults();
  }, [quizId]);

  const fetchQuizAndResults = async () => {
    try {
      setLoading(true);
      const quizData = await getQuizById(quizId);
      const resultsData = await getQuizResults(quizId);
      setQuiz(quizData);
      setResults(resultsData);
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
          <h3>Loading...</h3>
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
              <div style={{ fontSize: '12px', color: '#666' }}>Teacher</div>
                </div>
             </div>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </div>
        </nav>
{/* Main Content */}
  <div className="dashboard-content">
    <div className="dashboard-header">
      <div>
        <h1>Quiz Results: {quiz?.title}</h1>
        <p style={{ color: '#666', margin: '5px 0' }}>
          {results.length} student(s) attempted this quiz
        </p>
      </div>
      <button onClick={() => navigate('/teacher/dashboard')} className="btn-secondary">
        ← Back to Dashboard
      </button>
    </div>

    {results.length === 0 ? (
      <div className="empty-state">
        <h3>No attempts yet</h3>
        <p>Students haven't attempted this quiz yet.</p>
      </div>
    ) : (
      <div style={{ background: 'white', borderRadius: '10px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#667eea', color: 'white' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left' }}>#</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Student</th>
              <th style={{ padding: '15px', textAlign: 'center' }}>Score</th>
              <th style={{ padding: '15px', textAlign: 'center' }}>Percentage</th>
              <th style={{ padding: '15px', textAlign: 'center' }}>Correct</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Attempted At</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={result.id} style={{ borderBottom: '1px solid #e0e0e0' }}>
                <td style={{ padding: '15px' }}>{index + 1}</td>
                <td style={{ padding: '15px', fontWeight: '600' }}>{result.studentUsername}</td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  <span style={{
                    padding: '5px 15px',
                    background: result.percentage >= 80 ? '#d4edda' : 
                               result.percentage >= 60 ? '#fff3cd' : '#f8d7da',
                    color: result.percentage >= 80 ? '#155724' : 
                           result.percentage >= 60 ? '#856404' : '#721c24',
                    borderRadius: '20px',
                    fontWeight: '600'
                  }}>
                    {result.score}/{result.totalMarks}
                  </span>
                </td>
                <td style={{ padding: '15px', textAlign: 'center', fontWeight: '600' }}>
                  {result.percentage.toFixed(2)}%
                </td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  {result.correctAnswers}/{result.totalQuestions}
                </td>
                <td style={{ padding: '15px', color: '#666' }}>
                  {new Date(result.attemptedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Statistics */}
        <div style={{ padding: '20px', background: '#f8f9fa', display: 'flex', gap: '40px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#666' }}>Average Score</div>
            <div style={{ fontSize: '24px', fontWeight: '600', color: '#667eea' }}>
              {(results.reduce((sum, r) => sum + r.percentage, 0) / results.length).toFixed(2)}%
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#666' }}>Highest Score</div>
            <div style={{ fontSize: '24px', fontWeight: '600', color: '#28a745' }}>
              {Math.max(...results.map(r => r.percentage)).toFixed(2)}%
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#666' }}>Lowest Score</div>
            <div style={{ fontSize: '24px', fontWeight: '600', color: '#dc3545' }}>
              {Math.min(...results.map(r => r.percentage)).toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
</div>);
}
export default ViewResults;