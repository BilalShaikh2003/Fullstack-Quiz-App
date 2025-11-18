import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getQuizById } from '../api/quizService';
import { getQuestionsForTeacher, addQuestion, deleteQuestion } from '../api/questionService';
import '../styles/Dashboard.css';

function ManageQuestions() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { quizId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    questionText: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctOption: 'A',
    marks: 1,
  });

  useEffect(() => {
    fetchQuizAndQuestions();
  }, [quizId]);

  const fetchQuizAndQuestions = async () => {
    try {
      setLoading(true);
      const quizData = await getQuizById(quizId);
      const questionsData = await getQuestionsForTeacher(quizId);
      setQuiz(quizData);
      setQuestions(questionsData);
    } catch (err) {
      alert('Failed to load questions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addQuestion(quizId, {
        ...formData,
        marks: parseInt(formData.marks),
      });

      // Reset form
      setFormData({
        questionText: '',
        optionA: '',
        optionB: '',
        optionC: '',
        optionD: '',
        correctOption: 'A',
        marks: 1,
      });

      setShowForm(false);
      fetchQuizAndQuestions(); // Refresh
      alert('Question added successfully!');
    } catch (err) {
      alert('Failed to add question');
      console.error(err);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await deleteQuestion(questionId);
        fetchQuizAndQuestions(); // Refresh
      } catch (err) {
        alert('Failed to delete question');
        console.error(err);
      }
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
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <h1>{quiz?.title}</h1>
            <p style={{ color: '#666', margin: '5px 0' }}>{questions.length} Questions</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => setShowForm(!showForm)} className="btn-create">
              {showForm ? 'Cancel' : '+ Add Question'}
            </button>
            <button onClick={() => navigate('/teacher/dashboard')} className="btn-secondary">
              ← Back
            </button>
          </div>
        </div>

        {/* Add Question Form */}
        {showForm && (
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', marginBottom: '30px' }}>
            <h3>Add New Question</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Question Text *</label>
                <textarea
                  name="questionText"
                  value={formData.questionText}
                  onChange={handleChange}
                  required
                  rows="3"
                  style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '2px solid #e0e0e0' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="form-group">
                  <label>Option A *</label>
                  <input
                    type="text"
                    name="optionA"
                    value={formData.optionA}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Option B *</label>
                  <input
                    type="text"
                    name="optionB"
                    value={formData.optionB}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Option C *</label>
                  <input
                    type="text"
                    name="optionC"
                    value={formData.optionC}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Option D *</label>
                  <input
                    type="text"
                    name="optionD"
                    value={formData.optionD}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="form-group">
                  <label>Correct Option *</label>
                  <select
                    name="correctOption"
                    value={formData.correctOption}
                    onChange={handleChange}
                    required
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Marks *</label>
                  <input
                    type="number"
                    name="marks"
                    value={formData.marks}
                    onChange={handleChange}
                    required
                    min="1"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary">
                Add Question
              </button>
            </form>
          </div>
        )}

        {/* Questions List */}
        {questions.length === 0 ? (
          <div className="empty-state">
            <h3>No questions yet</h3>
            <p>Add questions to this quiz to get started!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {questions.map((question, index) => (
              <div key={question.id} style={{ background: 'white', padding: '20px', borderRadius: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: '#333', marginBottom: '15px' }}>
                      Q{index + 1}. {question.questionText}
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                      <div style={{ padding: '10px', background: question.correctOption === 'A' ? '#d4edda' : '#f8f9fa', borderRadius: '5px' }}>
                        <strong>A:</strong> {question.optionA}
                      </div>
                      <div style={{ padding: '10px', background: question.correctOption === 'B' ? '#d4edda' : '#f8f9fa', borderRadius: '5px' }}>
                        <strong>B:</strong> {question.optionB}
                      </div>
                      <div style={{ padding: '10px', background: question.correctOption === 'C' ? '#d4edda' : '#f8f9fa', borderRadius: '5px' }}>
                        <strong>C:</strong> {question.optionC}
                      </div>
                      <div style={{ padding: '10px', background: question.correctOption === 'D' ? '#d4edda' : '#f8f9fa', borderRadius: '5px' }}>
                        <strong>D:</strong> {question.optionD}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '20px', color: '#666', fontSize: '14px' }}>
                      <span>✅ Correct: {question.correctOption}</span>
                      <span>🎯 Marks: {question.marks}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteQuestion(question.id)}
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

export default ManageQuestions;