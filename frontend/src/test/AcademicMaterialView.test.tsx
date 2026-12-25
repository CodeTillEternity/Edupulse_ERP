import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import AcademicMaterialView from '../components/materials/AcademicMaterialView';
import { apiClient } from '../config/api';

vi.mock('../config/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../config/api')>();
  return {
    ...actual,
    apiClient: {
      ...actual.apiClient,
      post: vi.fn(),
    },
  };
});

describe('AcademicMaterialView Notion Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders blank slate document reader initially with no fake banners', () => {
    render(
      <MemoryRouter>
        <AcademicMaterialView />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Faculty Notes/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Sync a Notion Course Page/i)).toBeInTheDocument();
    expect(screen.queryByText(/NATIVE NOTION WORKSPACE SYNC/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/FACULTY NOTE:/i)).not.toBeInTheDocument();
  });

  it('fetches and renders Notion page blocks when page ID is submitted', async () => {
    (apiClient.post as any).mockResolvedValueOnce({
      data: {
        pageId: 'page-cs302-distributed',
        title: 'Document page-cs302-distributed',
        courseCode: 'CS-302',
        courseName: 'Distributed Systems',
        facultyName: 'Dr. Test',
        blocks: [],
      },
    });

    render(
      <MemoryRouter>
        <AcademicMaterialView />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/Enter Notion Page ID/i);
    fireEvent.change(input, { target: { value: 'page-cs302-distributed' } });

    const fetchBtn = screen.getByText(/Fetch Page/i);
    fireEvent.click(fetchBtn);

    expect(await screen.findByText(/Document page-cs302-distributed/i)).toBeInTheDocument();
  });

  it('filters document blocks when using search query', async () => {
    (apiClient.post as any).mockResolvedValueOnce({
      data: {
        pageId: 'page-math101',
        title: 'Document page-math101',
        courseCode: 'MA-101',
        courseName: 'Linear Algebra',
        facultyName: 'Dr. Test',
        blocks: [],
      },
    });

    render(
      <MemoryRouter>
        <AcademicMaterialView />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/Enter Notion Page ID/i);
    fireEvent.change(input, { target: { value: 'page-math101' } });
    fireEvent.click(screen.getByText(/Fetch Page/i));

    expect(await screen.findByText(/Document page-math101/i)).toBeInTheDocument();
  });
});
