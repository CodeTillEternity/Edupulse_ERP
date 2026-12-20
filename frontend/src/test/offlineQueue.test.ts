import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getOfflineQueue,
  enqueueMutation,
  dequeueMutation,
  updateMutationStatus,
  clearOfflineQueue,
  syncOfflineQueue,
} from '../lib/offlineQueue';
import { axiosClient } from '../api/axiosClient';

vi.mock('../api/axiosClient', () => ({
  axiosClient: {
    request: vi.fn(),
  },
}));

describe('offlineQueue', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('enqueues, updates status, dequeues, and clears mutations', () => {
    const first = enqueueMutation({
      url: '/api/v1/finance/payments',
      method: 'POST',
      data: { amount: 5000 },
      description: 'Record tuition payment',
    });

    expect(first.status).toBe('PENDING');
    expect(first.retryCount).toBe(0);
    expect(getOfflineQueue()).toHaveLength(1);

    updateMutationStatus(first.id, 'FAILED', 'Timeout');
    const updated = getOfflineQueue()[0];
    expect(updated.status).toBe('FAILED');
    expect(updated.retryCount).toBe(1);
    expect(updated.lastError).toBe('Timeout');

    dequeueMutation(first.id);
    expect(getOfflineQueue()).toHaveLength(0);

    enqueueMutation({
      url: '/api/v1/attendance',
      method: 'POST',
      description: 'Mark attendance',
    });
    expect(getOfflineQueue()).toHaveLength(1);
    clearOfflineQueue();
    expect(getOfflineQueue()).toHaveLength(0);
  });

  it('syncs pending mutations in FIFO order and reports progress', async () => {
    vi.mocked(axiosClient.request).mockResolvedValue({ data: { ok: true } });

    enqueueMutation({ url: '/api/v1/first', method: 'POST', description: 'First' });
    enqueueMutation({ url: '/api/v1/second', method: 'PATCH', description: 'Second' });

    const progress = vi.fn();
    const result = await syncOfflineQueue(progress);

    expect(result).toEqual({ successful: 2, failed: 0 });
    expect(progress).toHaveBeenNthCalledWith(1, 1, 2);
    expect(progress).toHaveBeenNthCalledWith(2, 2, 2);
    expect(axiosClient.request).toHaveBeenCalledTimes(2);
    expect(getOfflineQueue()).toHaveLength(0);
  });

  it('aborts remaining queue items on network error and preserves pending entries', async () => {
    vi.mocked(axiosClient.request).mockRejectedValueOnce({ message: 'Network Error' });

    enqueueMutation({ url: '/api/v1/first', method: 'POST', description: 'First' });
    enqueueMutation({ url: '/api/v1/second', method: 'POST', description: 'Second' });

    const result = await syncOfflineQueue();

    expect(result).toEqual({ successful: 0, failed: 1 });
    expect(axiosClient.request).toHaveBeenCalledTimes(1);
    const remaining = getOfflineQueue();
    expect(remaining).toHaveLength(2);
    expect(remaining[0].status).toBe('FAILED');
    expect(remaining[1].status).toBe('PENDING');
  });
});
