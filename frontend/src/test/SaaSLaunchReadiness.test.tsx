import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PaymentSuccess from '../pages/PaymentSuccess';
import Login from '../pages/Login';
import { useAuthStore } from '../store/useAuthStore';
import { axiosClient } from '../api/axiosClient';

vi.mock('../api/axiosClient', async () => {
  const actual = await vi.importActual<typeof import('../api/axiosClient')>('../api/axiosClient');
  return {
    ...actual,
    axiosClient: {
      ...actual.axiosClient,
      get: vi.fn(),
      post: vi.fn(),
    },
    isTauriDesktop: () => false,
    resolveBaseUrl: () => 'http://localhost:8081',
  };
});

describe('SaaS Launch Readiness UI', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.getState().logout();
  });

  it('PaymentSuccess verifies backend subscription before unlocking ACTIVE status', async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      tenantId: 'campus-1',
      tenantStatus: 'TRIAL_ACTIVE',
    });

    (axiosClient.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      data: { accountStatus: 'ACTIVE', tier: 'PRO' },
    });

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/payment-success?subscription_id=sub_123&tier=PRO']}>
          <PaymentSuccess />
        </MemoryRouter>
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(axiosClient.get).toHaveBeenCalledWith('/api/v1/saas/billing/subscription');
    });

    await waitFor(() => {
      expect(useAuthStore.getState().tenantStatus).toBe('ACTIVE');
    });
    expect(screen.getByText(/ACTIVE \(Paid\)/i)).toBeInTheDocument();
  });

  it('Login renders Google OAuth button and consumes oauthToken callback params', async () => {
    render(
      <MemoryRouter initialEntries={['/login?oauthToken=jwt_abc&username=dean&role=ADMIN&tenantId=oxford&tenantStatus=ACTIVE']}>
        <Login />
      </MemoryRouter>
    );

    expect(screen.getByRole('button', { name: /Continue with Google/i })).toBeInTheDocument();

    await waitFor(() => {
      expect(useAuthStore.getState().isAuthenticated).toBe(true);
      expect(useAuthStore.getState().token).toBe('jwt_abc');
      expect(useAuthStore.getState().tenantId).toBe('oxford');
    });
  });
});
