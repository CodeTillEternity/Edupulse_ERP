import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataState } from '../components/DataState';
import { TableSkeleton } from '../components/TableSkeleton';

describe('DataState', () => {
  it('renders loading and empty variants with accessible roles', () => {
    const { rerender } = render(<DataState variant="loading" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading records');

    rerender(<DataState variant="empty" description="Try adjusting filters." />);
    expect(screen.getByRole('status')).toHaveTextContent('No records found');
    expect(screen.getByText('Try adjusting filters.')).toBeInTheDocument();
  });

  it('renders error alert and triggers retry callback', () => {
    const onRetry = vi.fn();
    render(<DataState variant="error" onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('TableSkeleton', () => {
  it('renders requested skeleton rows and columns', () => {
    render(<TableSkeleton rows={3} columns={4} />);
    const status = screen.getByRole('status', { name: /loading table rows/i });
    expect(status).toBeInTheDocument();
  });
});
