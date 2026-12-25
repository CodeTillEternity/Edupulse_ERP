import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import BillingDashboard from '../pages/Billing/BillingDashboard.jsx';
import axiosClient from '../api/axiosClient.js';

vi.mock('../api/axiosClient.js', () => ({
  default: {
    post: vi.fn(),
  },
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('BillingDashboard Pricing Cards & Razorpay Modal Checkout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all pricing tiers with proper features and prices', () => {
    render(
      <BrowserRouter>
        <BillingDashboard />
      </BrowserRouter>
    );

    expect(screen.getByText('Pro Institutional Plan')).toBeInTheDocument();
    expect(screen.getByText('₹5')).toBeInTheDocument();
    expect(screen.getByText('₹15')).toBeInTheDocument();
    expect(screen.getByText('₹25')).toBeInTheDocument();
    expect(screen.getByText('Starter Institution')).toBeInTheDocument();
    expect(screen.getByText('Enterprise Dedicated')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Upgrade Now/i })).toBeInTheDocument();
    expect(screen.getByText(/RBI & PCI-DSS Compliant/i)).toBeInTheDocument();
  });

  it('handleUpgrade creates a Razorpay order, opens modal, and verifies signature on success', async () => {
    const mockOpen = vi.fn();
    const mockOn = vi.fn();
    let capturedOpts: Record<string, unknown> = {};
    (window as any).Razorpay = vi.fn().mockImplementation(function (this: any, opts: Record<string, unknown>) {
      capturedOpts = opts;
      this.open = mockOpen;
      this.on = mockOn;
      return this;
    });

    (axiosClient.post as any)
      .mockResolvedValueOnce({
        data: {
          order_id: 'order_rzp_test_123',
          amount: 1500,
          currency: 'INR',
          key_id: 'rzp_test_UGBI3jj1Yn5Qf9',
        },
      })
      .mockResolvedValueOnce({
        data: {
          verified: true,
          status: 'paid',
        },
      });

    render(
      <BrowserRouter>
        <BillingDashboard />
      </BrowserRouter>
    );

    const upgradeBtn = screen.getByRole('button', { name: /Upgrade Now/i });
    fireEvent.click(upgradeBtn);

    await waitFor(() => {
      expect(axiosClient.post).toHaveBeenCalledWith(
        '/api/create-order',
        expect.objectContaining({
          amount: 1500,
          currency: 'INR',
        })
      );
      expect(window.Razorpay).toHaveBeenCalledWith(
        expect.objectContaining({
          order_id: 'order_rzp_test_123',
          amount: 1500,
          currency: 'INR',
          name: 'EduPulse SaaS',
        })
      );
      expect(mockOn).toHaveBeenCalledWith('payment.failed', expect.any(Function));
      expect(mockOpen).toHaveBeenCalled();
    });

    await (capturedOpts.handler as (resp: Record<string, string>) => Promise<void>)({
      razorpay_order_id: 'order_rzp_test_123',
      razorpay_payment_id: 'pay_rzp_test_456',
      razorpay_signature: 'sig_valid_789',
    });

    expect(axiosClient.post).toHaveBeenCalledWith('/api/verify-payment', {
      razorpay_order_id: 'order_rzp_test_123',
      razorpay_payment_id: 'pay_rzp_test_456',
      razorpay_signature: 'sig_valid_789',
      tier: 'PRO',
    });
  });
});
