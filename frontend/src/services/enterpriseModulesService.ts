import axiosClient from '../api/axiosClient';

export const enterpriseModulesService = {
  // Hostel
  listHostels: () => axiosClient.get('/api/v1/enterprise/hostels').then((r) => r.data),
  createHostel: (data: any) => axiosClient.post('/api/v1/enterprise/hostels', data).then((r) => r.data),
  listRooms: (hostelId?: number) =>
    axiosClient.get('/api/v1/enterprise/hostels/rooms', { params: hostelId ? { hostelId } : {} }).then((r) => r.data),
  createRoom: (data: any) => axiosClient.post('/api/v1/enterprise/hostels/rooms', data).then((r) => r.data),
  listAllocations: () => axiosClient.get('/api/v1/enterprise/hostels/allocations').then((r) => r.data),
  allocateBed: (data: any) => axiosClient.post('/api/v1/enterprise/hostels/allocations', data).then((r) => r.data),
  checkoutBed: (id: number) => axiosClient.post(`/api/v1/enterprise/hostels/allocations/${id}/checkout`).then((r) => r.data),
  hostelAnalytics: () => axiosClient.get('/api/v1/enterprise/hostels/analytics').then((r) => r.data),

  // Procurement & Inventory
  listVendors: () => axiosClient.get('/api/v1/enterprise/procurement/vendors').then((r) => r.data),
  createVendor: (data: any) => axiosClient.post('/api/v1/enterprise/procurement/vendors', data).then((r) => r.data),
  listInventory: () => axiosClient.get('/api/v1/enterprise/procurement/inventory').then((r) => r.data),
  createInventoryItem: (data: any) => axiosClient.post('/api/v1/enterprise/procurement/inventory', data).then((r) => r.data),
  listOrders: () => axiosClient.get('/api/v1/enterprise/procurement/orders').then((r) => r.data),
  createOrder: (data: any) => axiosClient.post('/api/v1/enterprise/procurement/orders', data).then((r) => r.data),
  approveOrder: (id: number) => axiosClient.post(`/api/v1/enterprise/procurement/orders/${id}/approve`).then((r) => r.data),
  receiveOrder: (id: number) => axiosClient.post(`/api/v1/enterprise/procurement/orders/${id}/receive`).then((r) => r.data),
  procurementAnalytics: () => axiosClient.get('/api/v1/enterprise/procurement/analytics').then((r) => r.data),

  // Assets
  listAssets: () => axiosClient.get('/api/v1/enterprise/assets').then((r) => r.data),
  registerAsset: (data: any) => axiosClient.post('/api/v1/enterprise/assets', data).then((r) => r.data),
  allocateAsset: (id: number, data: { assignedTo: string; location?: string }) =>
    axiosClient.post(`/api/v1/enterprise/assets/${id}/allocate`, data).then((r) => r.data),
  depreciateAsset: (id: number) => axiosClient.post(`/api/v1/enterprise/assets/${id}/depreciate`).then((r) => r.data),
  assetAnalytics: () => axiosClient.get('/api/v1/enterprise/assets/analytics').then((r) => r.data),

  // Research & Grants
  listProjects: () => axiosClient.get('/api/v1/enterprise/research/projects').then((r) => r.data),
  createProject: (data: any) => axiosClient.post('/api/v1/enterprise/research/projects', data).then((r) => r.data),
  updateGrant: (id: number, data: any) => axiosClient.patch(`/api/v1/enterprise/research/projects/${id}`, data).then((r) => r.data),
  listOutputs: () => axiosClient.get('/api/v1/enterprise/research/outputs').then((r) => r.data),
  recordOutput: (data: any) => axiosClient.post('/api/v1/enterprise/research/outputs', data).then((r) => r.data),
  researchAnalytics: () => axiosClient.get('/api/v1/enterprise/research/analytics').then((r) => r.data),

  // Placements
  listCompanies: () => axiosClient.get('/api/v1/enterprise/placements/companies').then((r) => r.data),
  createCompany: (data: any) => axiosClient.post('/api/v1/enterprise/placements/companies', data).then((r) => r.data),
  listJobs: () => axiosClient.get('/api/v1/enterprise/placements/jobs').then((r) => r.data),
  createJob: (data: any) => axiosClient.post('/api/v1/enterprise/placements/jobs', data).then((r) => r.data),
  listApplications: () => axiosClient.get('/api/v1/enterprise/placements/applications').then((r) => r.data),
  applyJob: (data: any) => axiosClient.post('/api/v1/enterprise/placements/applications', data).then((r) => r.data),
  placementAnalytics: () => axiosClient.get('/api/v1/enterprise/placements/analytics').then((r) => r.data),

  // Alumni
  listAlumni: () => axiosClient.get('/api/v1/enterprise/alumni/profiles').then((r) => r.data),
  registerAlumni: (data: any) => axiosClient.post('/api/v1/enterprise/alumni/profiles', data).then((r) => r.data),
  listAlumniEvents: () => axiosClient.get('/api/v1/enterprise/alumni/events').then((r) => r.data),
  createAlumniEvent: (data: any) => axiosClient.post('/api/v1/enterprise/alumni/events', data).then((r) => r.data),
  listDonations: () => axiosClient.get('/api/v1/enterprise/alumni/donations').then((r) => r.data),
  recordDonation: (data: any) => axiosClient.post('/api/v1/enterprise/alumni/donations', data).then((r) => r.data),
  alumniAnalytics: () => axiosClient.get('/api/v1/enterprise/alumni/analytics').then((r) => r.data),

  // Governance, Holds, Health, Question Bank, Installments, HR
  listGovernance: () => axiosClient.get('/api/v1/enterprise/ops/governance').then((r) => r.data),
  saveGovernance: (data: any) => axiosClient.post('/api/v1/enterprise/ops/governance', data).then((r) => r.data),
  listHolds: () => axiosClient.get('/api/v1/enterprise/ops/holds').then((r) => r.data),
  placeHold: (data: any) => axiosClient.post('/api/v1/enterprise/ops/holds', data).then((r) => r.data),
  releaseHold: (id: number) => axiosClient.post(`/api/v1/enterprise/ops/holds/${id}/release`).then((r) => r.data),
  listQuestions: () => axiosClient.get('/api/v1/enterprise/ops/question-bank').then((r) => r.data),
  addQuestion: (data: any) => axiosClient.post('/api/v1/enterprise/ops/question-bank', data).then((r) => r.data),
  listOpenings: () => axiosClient.get('/api/v1/enterprise/ops/hr/openings').then((r) => r.data),
  saveOpening: (data: any) => axiosClient.post('/api/v1/enterprise/ops/hr/openings', data).then((r) => r.data),

  // Accounting, Budgets, Accounts Payable & Scholarships
  listGlAccounts: () => axiosClient.get('/api/v1/enterprise/accounting/accounts').then((r) => r.data),
  createGlAccount: (data: any) => axiosClient.post('/api/v1/enterprise/accounting/accounts', data).then((r) => r.data),
  listJournals: () => axiosClient.get('/api/v1/enterprise/accounting/journals').then((r) => r.data),
  postJournal: (data: any) => axiosClient.post('/api/v1/enterprise/accounting/journals', data).then((r) => r.data),
  listBudgets: () => axiosClient.get('/api/v1/enterprise/accounting/budgets').then((r) => r.data),
  saveBudget: (data: any) => axiosClient.post('/api/v1/enterprise/accounting/budgets', data).then((r) => r.data),
  listPayables: () => axiosClient.get('/api/v1/enterprise/accounting/payables').then((r) => r.data),
  createPayable: (data: any) => axiosClient.post('/api/v1/enterprise/accounting/payables', data).then((r) => r.data),
  markPayablePaid: (id: number) => axiosClient.post(`/api/v1/enterprise/accounting/payables/${id}/pay`).then((r) => r.data),
  listScholarships: () => axiosClient.get('/api/v1/enterprise/accounting/scholarships').then((r) => r.data),
  createScholarship: (data: any) => axiosClient.post('/api/v1/enterprise/accounting/scholarships', data).then((r) => r.data),
  listScholarshipAwards: () => axiosClient.get('/api/v1/enterprise/accounting/awards').then((r) => r.data),
  awardScholarship: (data: any) => axiosClient.post('/api/v1/enterprise/accounting/awards', data).then((r) => r.data),
  accountingAnalytics: () => axiosClient.get('/api/v1/enterprise/accounting/analytics').then((r) => r.data),

  // Exam Operations & Graduation Audit
  listHallTickets: () => axiosClient.get('/api/v1/enterprise/exam-ops/hall-tickets').then((r) => r.data),
  issueHallTicket: (data: any) => axiosClient.post('/api/v1/enterprise/exam-ops/hall-tickets', data).then((r) => r.data),
  listInvigilators: () => axiosClient.get('/api/v1/enterprise/exam-ops/invigilators').then((r) => r.data),
  assignInvigilator: (data: any) => axiosClient.post('/api/v1/enterprise/exam-ops/invigilators', data).then((r) => r.data),
  listRevaluations: () => axiosClient.get('/api/v1/enterprise/exam-ops/revaluations').then((r) => r.data),
  requestRevaluation: (data: any) => axiosClient.post('/api/v1/enterprise/exam-ops/revaluations', data).then((r) => r.data),
  resolveRevaluation: (id: number, data: any) => axiosClient.patch(`/api/v1/enterprise/exam-ops/revaluations/${id}`, data).then((r) => r.data),
  listGraduationAudits: () => axiosClient.get('/api/v1/enterprise/exam-ops/graduation-audits').then((r) => r.data),
  runGraduationAudit: (data: any) => axiosClient.post('/api/v1/enterprise/exam-ops/graduation-audits', data).then((r) => r.data),
  examOpsAnalytics: () => axiosClient.get('/api/v1/enterprise/exam-ops/analytics').then((r) => r.data),

  // Security & Access Ops
  listApiKeys: () => axiosClient.get('/api/v1/enterprise/security-ops/api-keys').then((r) => r.data),
  generateApiKey: (data: any) => axiosClient.post('/api/v1/enterprise/security-ops/api-keys', data).then((r) => r.data),
  revokeApiKey: (id: number) => axiosClient.post(`/api/v1/enterprise/security-ops/api-keys/${id}/revoke`).then((r) => r.data),
  listLoginActivity: () => axiosClient.get('/api/v1/enterprise/security-ops/login-activity').then((r) => r.data),
  listDelegations: () => axiosClient.get('/api/v1/enterprise/security-ops/delegations').then((r) => r.data),
  createDelegation: (data: any) => axiosClient.post('/api/v1/enterprise/security-ops/delegations', data).then((r) => r.data),
  revokeDelegation: (id: number) => axiosClient.post(`/api/v1/enterprise/security-ops/delegations/${id}/revoke`).then((r) => r.data),
};
