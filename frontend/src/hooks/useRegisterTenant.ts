import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../config/api';

export interface TenantRegistrationPayload {
  institutionName: string;
  adminEmail: string;
  adminName: string;
  adminPassword?: string;
}

export interface TenantRegistrationResponse {
  tenantId: string;
  status: string;
  trialEndDate: string;
  institutionName: string;
  adminEmail: string;
  message: string;
}

export const useRegisterTenant = () => {
  const queryClient = useQueryClient();

  return useMutation<TenantRegistrationResponse, Error, TenantRegistrationPayload>({
    mutationFn: async (payload: TenantRegistrationPayload) => {
      const response = await apiClient.post('/api/v1/saas/register', payload);
      const body = response.data as { data?: TenantRegistrationResponse } & TenantRegistrationResponse;
      return (body?.data ?? body) as TenantRegistrationResponse;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tenants'] });
    },
  });
};
