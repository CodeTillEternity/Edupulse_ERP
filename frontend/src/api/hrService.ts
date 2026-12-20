import axiosClient from './axiosClient';

/**
 * Submits a new leave request for a faculty member.
 */
export const applyForLeave = async (leaveData: Record<string, unknown>) => {
  const response = await axiosClient.post('/api/v1/hr/leaves', leaveData);
  return response.data;
};

/**
 * Reviews a faculty leave application (approves or rejects).
 */
export const reviewLeave = async (
  leaveId: number | string,
  reviewData: { status: 'APPROVED' | 'REJECTED'; reviewNotes: string; reviewedBy?: string }
) => {
  const response = await axiosClient.put(`/api/v1/hr/leaves/${leaveId}/review`, reviewData);
  return response.data;
};

/**
 * Retrieves all pending faculty leave requests awaiting administrative decision.
 */
export const getPendingLeaves = async () => {
  const response = await axiosClient.get('/api/v1/hr/leaves/pending');
  return response.data;
};

/**
 * Retrieves leave application history for a specific faculty member.
 */
export const getFacultyLeaves = async (facultyId: number | string) => {
  const response = await axiosClient.get(`/api/v1/hr/leaves/faculty/${facultyId}`);
  return response.data;
};

/**
 * Retrieves all leave applications across the institution for the current tenant.
 */
export const getAllLeaves = async () => {
  const response = await axiosClient.get('/api/v1/hr/leaves');
  return response.data;
};

/**
 * Generates monthly payroll records for all faculty members with unpaid leave deductions.
 */
export const generateMonthlyPayroll = async (payrollData: {
  month: number;
  year: number;
  defaultBaseSalary?: number;
}) => {
  const response = await axiosClient.post('/api/v1/hr/payroll/generate', payrollData);
  return response.data;
};

/**
 * Retrieves monthly payroll records for a specific billing month and year.
 */
export const getMonthlyPayroll = async (month: number, year: number) => {
  const response = await axiosClient.get('/api/v1/hr/payroll', {
    params: { month, year },
  });
  return response.data;
};

/**
 * Marks a generated payslip as PAID and stamps disbursement date.
 */
export const markPayrollAsPaid = async (payrollId: number | string) => {
  const response = await axiosClient.put(`/api/v1/hr/payroll/${payrollId}/pay`);
  return response.data;
};

/**
 * Retrieves payroll disbursement history for a specific faculty member.
 */
export const getFacultyPayroll = async (facultyId: number | string) => {
  const response = await axiosClient.get(`/api/v1/hr/payroll/faculty/${facultyId}`);
  return response.data;
};

const hrService = {
  applyForLeave,
  reviewLeave,
  getPendingLeaves,
  getFacultyLeaves,
  getAllLeaves,
  generateMonthlyPayroll,
  getMonthlyPayroll,
  markPayrollAsPaid,
  getFacultyPayroll,
};

export default hrService;
