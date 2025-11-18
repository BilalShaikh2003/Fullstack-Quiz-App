import axios from './axios';

// ============ TEACHER APIs ============

// Create quiz
export const createQuiz = async (quizData) => {
  const response = await axios.post('/teacher/quiz', quizData);
  return response.data;
};

// Get all my quizzes
export const getMyQuizzes = async () => {
  const response = await axios.get('/teacher/quiz');
  return response.data;
};

// Get quiz by ID
export const getQuizById = async (quizId) => {
  const response = await axios.get(`/teacher/quiz/${quizId}`);
  return response.data;
};

// Update quiz
export const updateQuiz = async (quizId, quizData) => {
  const response = await axios.put(`/teacher/quiz/${quizId}`, quizData);
  return response.data;
};

// Delete quiz
export const deleteQuiz = async (quizId) => {
  const response = await axios.delete(`/teacher/quiz/${quizId}`);
  return response.data;
};

// Toggle quiz status
export const toggleQuizStatus = async (quizId) => {
  const response = await axios.patch(`/teacher/quiz/${quizId}/toggle`);
  return response.data;
};

// ============ STUDENT APIs ============

// Get all active quizzes
export const getActiveQuizzes = async () => {
  const response = await axios.get('/student/quizzes');
  return response.data;
};
// STUDENT GET QUIZ DETAILS
export const getStudentQuizById = async (quizId) => {
  const response = await axios.get(`/student/quiz/${quizId}`);
  return response.data;
};

// Get quiz questions for student
export const getQuizQuestions = async (quizId) => {
  const response = await axios.get(`/student/quiz/${quizId}/questions`);
  return response.data;
};

// Submit quiz
export const submitQuiz = async (submitData) => {
  const response = await axios.post('/student/quiz/submit', submitData);
  return response.data;
};

// Get my results
export const getMyResults = async () => {
  const response = await axios.get('/student/results');
  return response.data;
};