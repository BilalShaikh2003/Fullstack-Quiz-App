import axios from './axios';

// Get quiz results (for teacher)
export const getQuizResults = async (quizId) => {
  const response = await axios.get(`/teacher/quiz/${quizId}/results`);
  return response.data;
};