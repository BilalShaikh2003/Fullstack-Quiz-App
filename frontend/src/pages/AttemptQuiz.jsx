import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// import { getQuizById, getQuizQuestions, submitQuiz } from '../api/quizService';
import '../styles/Dashboard.css';
import { getStudentQuizById, getQuizQuestions, submitQuiz } from '../api/quizService';


function AttemptQuiz() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { quizId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    fetchQuizAndQuestions();
  }, [quizId]);

  // Timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && quiz) {
      // Time's up - auto submit
      handleSubmit();
    }
  }, [timeLeft, quiz]);

  const fetchQuizAndQuestions = async () => {
  try {
    setLoading(true);

    const quizData = await getStudentQuizById(quizId);
    const questionsData = await getQuizQuestions(quizId);

    setQuiz(quizData);
    setQuestions(questionsData);
    setTimeLeft(quizData.duration * 60);
  } catch (err) {
    console.log("FETCH ERROR:", err);
    alert(err.response?.data?.message || "Failed to load quiz");
    navigate("/student/dashboard");
  } finally {
    setLoading(false);
  }
};



  const handleAnswerChange = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option,
    });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (Object.keys(answers).length === 0) {
      alert('Please answer at least one question!');
      return;
    }

    if (!window.confirm('Are you sure you want to submit? You cannot change answers after submission.')) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await submitQuiz({
        quizId: parseInt(quizId),
        answers: answers,
      });

      alert(`Quiz submitted successfully!\nYour Score: ${response.data.score}/${response.data.totalMarks} (${response.data.percentage}%)`);
      navigate('/student/results');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">
          <h3>Loading quiz...</h3>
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
          <div style={{
            padding: '10px 20px',
            background: timeLeft < 60 ? '#dc3545' : '#667eea',
            color: 'white',
            borderRadius: '5px',
            fontWeight: '600',
            fontSize: '18px'
          }}>
            ⏱️ {formatTime(timeLeft)}
          </div>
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
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', marginBottom: '20px' }}>
            <h1 style={{ color: 'rgba(28, 159, 166, 1)' }}>{quiz?.title}</h1>
            <p style={{ color: '#666' }}>{quiz?.description}</p>
            <div style={{ display: 'flex', gap: '30px', marginTop: '15px', color: '#666' }}>
              <span>📝 {questions.length} Questions</span>
              <span>🎯 Total Marks: {quiz?.totalMarks}</span>
              <span>⏱️ Duration: {quiz?.duration} minutes</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {questions.map((question, index) => (
              <div key={question.id} style={{ background: 'white', padding: '30px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '20px', color: '#333' }}>
                  Question {index + 1} ({question.marks} mark{question.marks > 1 ? 's' : ''})
                </h3>
                <p style={{ fontSize: '18px', marginBottom: '20px', lineHeight: '1.6' }}>
                  {question.questionText}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {['A', 'B', 'C', 'D'].map((option) => (
                    <label
                      key={option}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '15px',
                        border: `2px solid ${answers[question.id] === option ? '#667eea' : '#e0e0e0'}`,
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        background: answers[question.id] === option ? '#f0f4ff' : 'white',
                      }}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={() => handleAnswerChange(question.id, option)}
                        style={{ marginRight: '15px', width: '20px', height: '20px' }}
                      />
                      <span style={{ flex: 1, fontSize: '16px' }}>
                        <strong>{option}:</strong> {question[`option${option}`]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => navigate('/student/dashboard')}
                className="btn-secondary"
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={submitting}
                style={{ minWidth: '200px' }}
              >
                {submitting ? 'Submitting...' : 'Submit Quiz'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AttemptQuiz;