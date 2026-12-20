import { describe, it, expect } from 'vitest';
import { formatCurrencyINR, formatDateDisplay, sanitizeCsvCell } from '../lib/formatters';

describe('formatters', () => {
  it('neutralizes CSV formula injection prefixes', () => {
    expect(sanitizeCsvCell('=CMD()')).toBe('"\'=CMD()"');
    expect(sanitizeCsvCell('+123')).toBe('"\'+123"');
    expect(sanitizeCsvCell('-123')).toBe('"\'-123"');
    expect(sanitizeCsvCell('@SUM(A1)')).toBe('"\'@SUM(A1)"');
    expect(sanitizeCsvCell('Alice "Bob"')).toBe('"Alice ""Bob"""');
    expect(sanitizeCsvCell(null)).toBe('""');
  });

  it('formats INR currency safely', () => {
    expect(formatCurrencyINR(1500)).toBe('₹1,500.00');
    expect(formatCurrencyINR(null)).toBe('₹0.00');
  });

  it('formats date arrays and fallback values', () => {
    expect(formatDateDisplay([2026, 4, 9])).toBe('2026-04-09');
    expect(formatDateDisplay(null)).toBe('N/A');
  });
});
