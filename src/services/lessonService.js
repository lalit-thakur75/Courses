import api from "../api/axios";

export const createLesson = async (lessonData) => {
  const res = await api.post("/lessons", lessonData);
  return res.data;
};

export const getLessonsByCourse = async (courseId) => {
  const res = await api.get(`/lessons/course/${courseId}`);
  return res.data;
};

export const updateLesson = async (id, lessonData) => {
  const res = await api.put(`/lessons/${id}`, lessonData);
  return res.data;
};

export const deleteLesson = async (id) => {
  const res = await api.delete(`/lessons/${id}`);
  return res.data;
};