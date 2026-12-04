import { describe, it, expect, vi, beforeEach } from 'vitest';
import axiosClient from '../api/axiosClient';
import { enterpriseModulesService } from '../services/enterpriseModulesService';

vi.mock('../api/axiosClient', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('enterpriseModulesService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (axiosClient.get as any).mockResolvedValue({ data: [] });
    (axiosClient.post as any).mockResolvedValue({ data: { id: 1 } });
  });

  it('calls hostel, procurement, asset, research, placement, alumni, and ops endpoints', async () => {
    await enterpriseModulesService.listHostels();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/hostels');

    await enterpriseModulesService.listVendors();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/procurement/vendors');

    await enterpriseModulesService.listAssets();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/assets');

    await enterpriseModulesService.listProjects();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/research/projects');

    await enterpriseModulesService.listCompanies();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/placements/companies');

    await enterpriseModulesService.listAlumni();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/alumni/profiles');

    await enterpriseModulesService.listGovernance();
    expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/enterprise/ops/governance');
  });
});
