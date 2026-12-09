import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EnrollStudent from '../pages/Admissions/EnrollStudent.jsx';
import * as studentService from '../services/studentService.js';
import { apiClient } from '../config/api';
import { toast } from 'sonner';

const renderWithProviders = (ui: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>{ui}</MemoryRouter>
    </QueryClientProvider>
  );
};

vi.mock('../services/studentService.js', () => ({
  enrollStudent: vi.fn(),
}));

vi.mock('../config/api', () => ({
  apiClient: {
    get: vi.fn((url: string) => {
      if (url.includes('/departments')) {
        return Promise.resolve({ data: [{ id: 1, name: 'Computer Science & Engineering', code: 'CSE' }] });
      }
      if (url.includes('/batches')) {
        return Promise.resolve({ data: [{ id: 2, name: '2024-2028' }] });
      }
      return Promise.resolve({ data: [] });
    }),
  },
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('EnrollStudent Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders enrollment form inputs correctly', async () => {
    renderWithProviders(<EnrollStudent />);

    expect(screen.getByLabelText(/Enrollment \/ Roll Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Institutional Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Academic Department \/ Branch/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Academic Batch \/ Cohort/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Enroll Student/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(apiClient.get).toHaveBeenCalledWith('/api/v1/batches');
    });
  });

  it('submits form data and fires success toast on 201 Created', async () => {
    const mockStudent = {
      id: 101,
      enrollmentNumber: 'ENR-2026-001',
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@institution.edu',
    };

    (studentService.enrollStudent as any).mockResolvedValue(mockStudent);

    renderWithProviders(<EnrollStudent />);

    await waitFor(() => {
      expect(screen.getByRole('option', { name: /Computer Science & Engineering/i })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: /2024-2028/i })).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Enrollment \/ Roll Number/i), {
      target: { value: 'ENR-2026-001' },
    });
    fireEvent.change(screen.getByLabelText(/First Name/i), {
      target: { value: 'Ada' },
    });
    fireEvent.change(screen.getByLabelText(/Last Name/i), {
      target: { value: 'Lovelace' },
    });
    fireEvent.change(screen.getByLabelText(/Institutional Email/i), {
      target: { value: 'ada@institution.edu' },
    });
    fireEvent.change(screen.getByLabelText(/Academic Department \/ Branch/i), {
      target: { value: '1' },
    });
    fireEvent.change(screen.getByLabelText(/Academic Batch \/ Cohort/i), {
      target: { value: '2' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Enroll Student/i }));

    await waitFor(() => {
      expect(studentService.enrollStudent).toHaveBeenCalledWith(
        expect.objectContaining({
          enrollmentNumber: 'ENR-2026-001',
          firstName: 'Ada',
          lastName: 'Lovelace',
          email: 'ada@institution.edu',
          departmentId: 1,
          batchId: 2,
          status: 'ACTIVE',
        })
      );
      expect(toast.success).toHaveBeenCalledWith(
        expect.stringContaining('enrolled successfully')
      );
    });
  });

  it('triggers error toast on conflict or bad request response', async () => {
    (studentService.enrollStudent as any).mockRejectedValue({
      response: {
        status: 400,
        data: { message: "Student with enrollment number 'ENR-2026-001' already exists" },
      },
    });

    renderWithProviders(<EnrollStudent />);

    await waitFor(() => {
      expect(screen.getByRole('option', { name: /Computer Science & Engineering/i })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: /2024-2028/i })).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Enrollment \/ Roll Number/i), {
      target: { value: 'ENR-2026-001' },
    });
    fireEvent.change(screen.getByLabelText(/First Name/i), {
      target: { value: 'Ada' },
    });
    fireEvent.change(screen.getByLabelText(/Last Name/i), {
      target: { value: 'Lovelace' },
    });
    fireEvent.change(screen.getByLabelText(/Institutional Email/i), {
      target: { value: 'ada@institution.edu' },
    });
    fireEvent.change(screen.getByLabelText(/Academic Department \/ Branch/i), {
      target: { value: '1' },
    });
    fireEvent.change(screen.getByLabelText(/Academic Batch \/ Cohort/i), {
      target: { value: '2' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Enroll Student/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        expect.stringContaining('already exists')
      );
    });
  });
});
