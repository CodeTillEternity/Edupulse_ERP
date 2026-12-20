import { describe, it, expect } from 'vitest';
import { formatAcademicYearLabel, formatProgramLabel } from '../lib/academicUtils';

describe('academicUtils', () => {
  describe('formatAcademicYearLabel', () => {
    it('returns N/A for null or undefined input', () => {
      expect(formatAcademicYearLabel(null)).toBe('N/A');
      expect(formatAcademicYearLabel(undefined)).toBe('N/A');
    });

    it('formats timestamp-based legacy academic year names using valid date ranges', () => {
      expect(
        formatAcademicYearLabel({
          id: 7,
          name: 'AY-1791887673956',
          startDate: '2026-07-01',
          endDate: '2027-05-31',
        })
      ).toBe('AY 2026-2027 (Record #7)');

      expect(
        formatAcademicYearLabel({
          id: 8,
          name: 'AY 1791888161420',
          startDate: '2150-01-01',
          endDate: '2151-01-01',
        })
      ).toBe('Legacy / Future Test Year #8 (2150–2151)');

      expect(formatAcademicYearLabel({ id: 9, name: 'AY_1791888161420' })).toBe(
        'Unverified Legacy Record #9'
      );
    });

    it('appends (Current Active) for active named academic years', () => {
      expect(formatAcademicYearLabel({ id: 1, name: '2026-27', isActive: true })).toBe(
        '2026-27 (Current Active)'
      );
      expect(formatAcademicYearLabel({ id: 2, name: '2025-26', isActive: false })).toBe('2025-26');
    });

    it('falls back to start/end years or record ID when name is absent', () => {
      expect(
        formatAcademicYearLabel({ id: 3, startDate: '2024-08-01', endDate: '2025-05-01' })
      ).toBe('AY 2024-2025');
      expect(formatAcademicYearLabel({ id: 4 })).toBe('Academic Year #4');
    });
  });

  describe('formatProgramLabel', () => {
    it('returns N/A for null or undefined program', () => {
      expect(formatProgramLabel(null)).toBe('N/A');
      expect(formatProgramLabel(undefined)).toBe('N/A');
    });

    it('strips trailing epoch timestamps and internal PROG codes', () => {
      expect(
        formatProgramLabel({
          id: 10,
          name: 'B.Tech Computer Science 1791888161420',
          code: 'PROG_1791887673959',
          duration: 4,
        })
      ).toBe('B.Tech Computer Science • 4-Year Degree');
    });

    it('includes human-readable program code and omits invalid duration', () => {
      expect(
        formatProgramLabel({
          id: 11,
          name: 'Master of Computer Applications',
          code: 'MCA',
          duration: 2,
        })
      ).toBe('Master of Computer Applications (MCA) • 2-Year Degree');

      expect(formatProgramLabel({ id: 12, name: 'Diploma', code: 'DIP', duration: 0 })).toBe(
        'Diploma (DIP)'
      );
    });
  });
});
