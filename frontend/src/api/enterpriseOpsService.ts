import axiosClient from './axiosClient';

/**
 * ==========================================
 * LIBRARY INVENTORY & CIRCULATION API
 * ==========================================
 */

export const addBook = async (bookData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/enterprise-ops/library/books', bookData);
  return response.data;
};

export const getBooks = async () => {
  const response = await axiosClient.get('/api/v1/enterprise-ops/library/books');
  return response.data;
};

export const getBookById = async (bookId: number | string) => {
  const response = await axiosClient.get(`/api/v1/enterprise-ops/library/books/${bookId}`);
  return response.data;
};

export const issueBook = async (issueData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/enterprise-ops/library/issues', issueData);
  return response.data;
};

export const returnBook = async (issueId: number | string) => {
  const response = await axiosClient.post(`/api/v1/enterprise-ops/library/issues/${issueId}/return`);
  return response.data;
};

export const getActiveIssues = async () => {
  const response = await axiosClient.get('/api/v1/enterprise-ops/library/issues/active');
  return response.data;
};

/**
 * ==========================================
 * FLEET TRANSPORT & ROUTE LOGISTICS API
 * ==========================================
 */

export const createVehicle = async (vehicleData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/enterprise-ops/transport/vehicles', vehicleData);
  return response.data;
};

export const getVehicles = async () => {
  const response = await axiosClient.get('/api/v1/enterprise-ops/transport/vehicles');
  return response.data;
};

export const createRoute = async (routeData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/enterprise-ops/transport/routes', routeData);
  return response.data;
};

export const getRoutes = async () => {
  const response = await axiosClient.get('/api/v1/enterprise-ops/transport/routes');
  return response.data;
};

export const assignStudent = async (assignmentData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/enterprise-ops/transport/assignments', assignmentData);
  return response.data;
};

export const getRouteAssignments = async (routeId: number | string) => {
  const response = await axiosClient.get(`/api/v1/enterprise-ops/transport/routes/${routeId}/assignments`);
  return response.data;
};

export const getAllAssignments = async () => {
  const response = await axiosClient.get('/api/v1/enterprise-ops/transport/assignments');
  return response.data;
};

export default {
  addBook,
  getBooks,
  getBookById,
  issueBook,
  returnBook,
  getActiveIssues,
  createVehicle,
  getVehicles,
  createRoute,
  getRoutes,
  assignStudent,
  getRouteAssignments,
  getAllAssignments,
};
