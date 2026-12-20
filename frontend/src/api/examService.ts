import axiosClient from './axiosClient';

/**
 * Schedules a new examination tied to a CourseOffering.
 */
export const createExam = async (examData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/academic/exams', examData);
  return response.data;
};

/**
 * Retrieves all scheduled examinations across the tenant institution.
 */
export const getExams = async () => {
  const response = await axiosClient.get('/api/v1/academic/exams');
  return response.data;
};

/**
 * Retrieves details for a specific examination.
 */
export const getExamById = async (id: number | string) => {
  const response = await axiosClient.get(`/api/v1/academic/exams/${id}`);
  return response.data;
};

/**
 * Retrieves scheduled examinations for a specific course offering.
 */
export const getExamsByOffering = async (offeringId: number | string) => {
  const response = await axiosClient.get(`/api/v1/academic/exams/offering/${offeringId}`);
  return response.data;
};

/**
 * Defines or updates a grading scale bracket (grade, minMarks, maxMarks, gradePoint).
 */
export const defineGradeScale = async (scaleData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/academic/grade-scales', scaleData);
  return response.data;
};

/**
 * Retrieves all configured grade scales for the tenant.
 */
export const getGradeScales = async () => {
  const response = await axiosClient.get('/api/v1/academic/grade-scales');
  return response.data;
};

/**
 * Submits student marks in bulk for an exam, automatically evaluating against GradeScale bands.
 */
export const recordStudentResults = async (
  examId: number | string,
  results: Array<Record<string, unknown>>
) => {
  const response = await axiosClient.post(`/api/v1/academic/exams/${examId}/results`, results);
  return response.data;
};

/**
 * Retrieves recorded student results for a specific examination.
 */
export const getExamResults = async (examId: number | string) => {
  const response = await axiosClient.get(`/api/v1/academic/exams/${examId}/results`);
  return response.data;
};

/**
 * Retrieves enrolled students for the batch associated with an examination's course offering.
 */
export const getStudentsForExam = async (examId: number | string) => {
  const response = await axiosClient.get(`/api/v1/academic/exams/${examId}/students`);
  return response.data;
};

/**
 * Generates and fetches an official academic transcript for a student by enrollment number.
 */
export const getStudentTranscript = async (enrollmentNumber: string) => {
  const response = await axiosClient.get(`/api/v1/academic/transcripts/${enrollmentNumber}`);
  return response.data;
};

const examService = {
  createExam,
  getExams,
  getExamById,
  getExamsByOffering,
  defineGradeScale,
  getGradeScales,
  recordStudentResults,
  getExamResults,
  getStudentsForExam,
  getStudentTranscript,
};

export default examService;
