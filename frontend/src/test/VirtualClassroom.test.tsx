import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import React from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import VirtualClassroom from '../components/classroom/VirtualClassroom';
import { ClassroomCallOverlay } from '../components/classroom/ClassroomCallOverlay';
import { VideoProvider, useVideo } from '../context/VideoContext';
import { apiClient } from '../config/api';

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    info: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock('../config/api', () => ({
  apiClient: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

vi.mock('@jitsi/react-sdk', () => ({
  JitsiMeeting: vi.fn(({ domain, roomName, onReadyToClose }) => (
    <div data-testid="mocked-jitsi-meeting">
      <span>Domain: {domain}</span>
      <span>Room: {roomName}</span>
      <button onClick={onReadyToClose} data-testid="jitsi-hangup-btn">
        Hangup
      </button>
    </div>
  )),
}));

describe('VirtualClassroom & ClassroomCallOverlay', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
  });

  it('renders quiet empty state when backend has no active classrooms', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: [] });

    render(
      <QueryClientProvider client={queryClient}>
        <VideoProvider>
          <MemoryRouter>
            <VirtualClassroom />
          </MemoryRouter>
        </VideoProvider>
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/No live lectures at the moment/i)).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /Start New Lecture/i })).toBeInTheDocument();
  });

  it('renders active classrooms returned from backend API', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      data: [
        {
          id: 1,
          courseCode: 'CS-101',
          courseName: 'Algorithms',
          instructorName: 'Prof. Kumar',
          roomName: 'EduPulse-CS101-Live',
          startTime: new Date().toISOString(),
          participantsCount: 12,
        },
      ],
    });

    render(
      <QueryClientProvider client={queryClient}>
        <VideoProvider>
          <MemoryRouter>
            <VirtualClassroom />
          </MemoryRouter>
        </VideoProvider>
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Algorithms')).toBeInTheDocument();
    });
    expect(screen.getByText(/Prof\. Kumar/)).toBeInTheDocument();
  });

  it('renders real JitsiMeeting inside PiP overlay when navigating away from classroom', () => {
    const Harness = () => {
      const { joinSession } = useVideo();
      React.useEffect(() => {
        joinSession({
          roomName: 'EduPulse-CS302-Live',
          courseCode: 'CS-302',
          title: 'Distributed Systems',
          instructor: 'Prof. Rao',
        });
      }, [joinSession]);

      return (
        <>
          <Routes>
            <Route path="/dashboard/materials" element={<div>Materials</div>} />
          </Routes>
          <ClassroomCallOverlay />
        </>
      );
    };

    render(
      <QueryClientProvider client={queryClient}>
        <VideoProvider>
          <MemoryRouter initialEntries={['/dashboard/materials']}>
            <Harness />
          </MemoryRouter>
        </VideoProvider>
      </QueryClientProvider>
    );

    const pip = screen.getByTestId('jitsi-persistent-container');
    expect(pip).toBeInTheDocument();
    expect(screen.getByTestId('mocked-jitsi-meeting')).toBeInTheDocument();
    expect(screen.getByText('Room: EduPulse-CS302-Live')).toBeInTheDocument();
    expect(screen.getByText('PiP')).toBeInTheDocument();
  });

  it('switches to list view when List button is clicked', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: [] });
    render(
      <QueryClientProvider client={queryClient}>
        <VideoProvider>
          <MemoryRouter>
            <VirtualClassroom />
          </MemoryRouter>
        </VideoProvider>
      </QueryClientProvider>
    );

    const listBtn = screen.getByRole('button', { name: /List/i });
    fireEvent.click(listBtn);
    await waitFor(() => {
      expect(screen.getByText(/No live lectures at the moment/i)).toBeInTheDocument();
    });
  });
});
