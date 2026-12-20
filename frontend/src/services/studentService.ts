import axiosClient from '../api/axiosClient';

/**
 * Enrolls a new student profile into the institutional registry.
 *
 * @param studentData Student profile and academic enrollment parameters
 * @returns Persisted student record
 */
export const enrollStudent = async (studentData: object) => {
  const response = await axiosClient.post('/api/v1/students', studentData);
  return response.data;
};

/**
 * Retrieves student profile by record identifier.
 *
 * @param id Student primary record ID
 * @returns Student profile record
 */
export const getStudentById = async (id: number | string) => {
  const response = await axiosClient.get(`/api/v1/students/${id}`);
  return response.data;
};

/**
 * Retrieves student profile by tenant-unique enrollment number.
 *
 * @param enrollmentNumber Institutional enrollment number
 * @returns Student profile record
 */
export const getStudentByEnrollment = async (enrollmentNumber: string) => {
  const response = await axiosClient.get(`/api/v1/students/enrollment/${enrollmentNumber}`);
  return response.data;
};

const studentService = {
  enrollStudent,
  getStudentById,
  getStudentByEnrollment,
};

export default studentService;
