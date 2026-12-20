import axiosClient from './axiosClient';

/**
 * Creates a new fee ledger head category.
 */
export const createFeeHead = async (headData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/finance/heads', headData);
  return response.data;
};

/**
 * Retrieves all defined fee head categories for the current tenant.
 */
export const getFeeHeads = async () => {
  const response = await axiosClient.get('/api/v1/finance/heads');
  return response.data;
};

/**
 * Creates a new fee structure blueprint with line items for a batch.
 */
export const createFeeStructure = async (structureData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/finance/structures', structureData);
  return response.data;
};

/**
 * Retrieves all fee structure blueprints for the tenant.
 */
export const getFeeStructures = async () => {
  const response = await axiosClient.get('/api/v1/finance/structures');
  return response.data;
};

/**
 * Retrieves fee structures configured for a specific academic batch.
 */
export const getFeeStructuresByBatch = async (batchId: number | string) => {
  const response = await axiosClient.get(`/api/v1/finance/structures/batch/${batchId}`);
  return response.data;
};

/**
 * Generates student invoices for all active students in a batch based on a fee structure.
 */
export const generateInvoicesForBatch = async (batchInvoiceData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/finance/invoices/batch', batchInvoiceData);
  return response.data;
};

/**
 * Records a payment against an outstanding student fee invoice.
 */
export const recordPayment = async (paymentData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/finance/payments', paymentData);
  return response.data;
};

/**
 * Retrieves the comprehensive student fee ledger and payment history by enrollment number.
 */
export const getStudentLedger = async (enrollmentNumber: string) => {
  const response = await axiosClient.get(`/api/v1/finance/ledger/student/${enrollmentNumber}`);
  return response.data;
};

/**
 * Retrieves all invoices issued for a specific student ID.
 */
export const getInvoicesByStudent = async (studentId: number | string) => {
  const response = await axiosClient.get(`/api/v1/finance/invoices/student/${studentId}`);
  return response.data;
};

/**
 * Retrieves paginated fee invoices with optional search, status filtering, and sorting.
 */
export const getInvoices = async (params: Record<string, unknown> = {}) => {
  const response = await axiosClient.get('/api/v1/finance/invoices', { params });
  return response.data;
};

const financeService = {
  createFeeHead,
  getFeeHeads,
  createFeeStructure,
  getFeeStructures,
  getFeeStructuresByBatch,
  generateInvoicesForBatch,
  recordPayment,
  getStudentLedger,
  getInvoicesByStudent,
  getInvoices,
};

export default financeService;
