import axios from './axios';

// Add question to quiz
export const addQuestion = async (quizId, questionData) => {
  const response = await axios.post(`/teacher/quiz/${quizId}/question`, questionData);
  return response.data;
};

// Get questions for teacher (with answers)
export const getQuestionsForTeacher = async (quizId) => {
  const response = await axios.get(`/teacher/quiz/${quizId}/questions`);
  return response.data;
};

// Update question
export const updateQuestion = async (questionId, questionData) => {
  const response = await axios.put(`/teacher/question/${questionId}`, questionData);
  return response.data;
};

// Delete question
export const deleteQuestion = async (questionId) => {
  const response = await axios.delete(`/teacher/question/${questionId}`);
  return response.data;
};