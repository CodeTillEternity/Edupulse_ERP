import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import StudentExamPortal from '../pages/Portal/StudentExamPortal';
import { apiClient } from '../config/api';
import { enterpriseModulesService } from '../services/enterpriseModulesService';

vi.mock('../config/api', () => ({
  apiClient: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

vi.mock('../services/enterpriseModulesService', () => ({
  enterpriseModulesService: {
    listHallTickets: vi.fn(),
  },
}));

describe('StudentExamPortal', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
  });

  it('renders scheduled exams and issued hall tickets', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: [{ id: 1, title: 'Midterm OS', courseCode: 'CS301', durationMinutes: 60, status: 'PUBLISHED' }],
    });
    vi.mocked(enterpriseModulesService.listHallTickets).mockResolvedValue([
      { id: 1, ticketCode: 'HT-123456', examName: 'Midterm OS', examCenter: 'Main Block', roomNumber: 'A-101', seatNumber: 'S-05' },
    ]);

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <StudentExamPortal />
        </MemoryRouter>
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getAllByText('Midterm OS').length).toBeGreaterThan(0);
    });
    expect(screen.getByText('HT-123456')).toBeInTheDocument();
  });
});
