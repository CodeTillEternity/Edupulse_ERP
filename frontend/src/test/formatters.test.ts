import { describe, it, expect, vi } from 'vitest';
import { formatCurrencyINR, formatDateDisplay, sanitizeCsvCell, exportToCsv } from '../lib/formatters';

describe('formatters', () => {
  it('neutralizes CSV formula injection prefixes', () => {
    expect(sanitizeCsvCell('=CMD()')).toBe('"\'=CMD()"');
    expect(sanitizeCsvCell('+123')).toBe('"\'+123"');
    expect(sanitizeCsvCell('-123')).toBe('"\'-123"');
    expect(sanitizeCsvCell('@SUM(A1)')).toBe('"\'@SUM(A1)"');
    expect(sanitizeCsvCell('\tTAB')).toBe('"\'\tTAB"');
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

  it('exports sanitized CSV with automatic .csv extension and cleans up blob URL', () => {
    const createObjectURL = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-csv');
    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    const clickSpy = vi.fn();
    const originalCreateElement = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      const el = originalCreateElement(tagName);
      if (tagName === 'a') {
        el.click = clickSpy;
      }
      return el;
    });

    exportToCsv('ledger-report', ['Student', 'Amount'], [['=HYPERLINK("x")', 500]]);

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-csv');

    vi.restoreAllMocks();
  });
});
