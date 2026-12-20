import axiosClient from './axiosClient';

/**
 * Schedules a new class timetable entry.
 */
export const scheduleClass = async (timetableData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/operations/timetable', timetableData);
  return response.data;
};

/**
 * Retrieves all scheduled timetable entries for an academic batch.
 */
export const getTimetableByBatch = async (batchId: number | string) => {
  const response = await axiosClient.get(`/api/v1/operations/timetable/batch/${batchId}`);
  return response.data;
};

/**
 * Records or updates daily attendance records for a list of students.
 */
export const markAttendance = async (attendanceList: Array<Record<string, unknown>>) => {
  const response = await axiosClient.post('/api/v1/operations/attendance', attendanceList);
  return response.data;
};

/**
 * Retrieves attendance records for a specific timetable entry and date.
 */
export const getAttendanceByTimetableAndDate = async (
  timetableEntryId: number | string,
  date: string
) => {
  const response = await axiosClient.get(`/api/v1/operations/attendance/timetable/${timetableEntryId}`, {
    params: { date },
  });
  return response.data;
};

/**
 * Retrieves all enrolled student profiles for an academic batch.
 */
export const getStudentsForBatch = async (batchId: number | string) => {
  const response = await axiosClient.get(`/api/v1/operations/students/batch/${batchId}`);
  return response.data;
};

const operationsService = {
  scheduleClass,
  getTimetableByBatch,
  markAttendance,
  getAttendanceByTimetableAndDate,
  getStudentsForBatch,
};

export default operationsService;
