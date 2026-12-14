// SPDX-License-Identifier: LicenseRef-Blockscout

import { describe, it, expect } from 'vitest';

import dayjs, { formatUtcOffset, formatWithUtcOffset } from './dayjs';

describe('formatUtcOffset', () => {
  it('names a whole-hour offset by its hours', () => {
    expect(formatUtcOffset(420)).toBe('UTC+7');
    expect(formatUtcOffset(-600)).toBe('UTC-10');
  });

  it('adds the minutes of a part-hour offset', () => {
    expect(formatUtcOffset(330)).toBe('UTC+5:30');
    expect(formatUtcOffset(345)).toBe('UTC+5:45');
    expect(formatUtcOffset(-210)).toBe('UTC-3:30');
  });

  it('is UTC alone without an offset', () => {
    expect(formatUtcOffset(0)).toBe('UTC');
  });
});

describe('formatWithUtcOffset', () => {
  it('gives the time with the offset it is shown in', () => {
    expect(formatWithUtcOffset(dayjs('2026-12-14T15:40:11Z').utcOffset(420))).toBe('Dec 14 2026 22:40:11 (UTC+7)');
    expect(formatWithUtcOffset(dayjs('2026-12-14T15:40:11Z').utc())).toBe('Dec 14 2026 15:40:11 (UTC)');
  });
});
