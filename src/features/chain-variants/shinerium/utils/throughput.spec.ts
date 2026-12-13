// SPDX-License-Identifier: LicenseRef-Blockscout

import type { ShineriumThroughput } from 'src/features/chain-variants/shinerium/types/api';

import { describe, it, expect } from 'vitest';

import { formatTps, getThroughputFigure } from './throughput';

const THROUGHPUT: ShineriumThroughput = {
  block_number: 2616081,
  block_timestamp: '2026-12-13T11:32:11.000000Z',
  is_stale: false,
  minute: { seconds: 60, blocks: 120, transactions: 852, tps: 14.2 },
  ten_seconds: { seconds: 10, blocks: 20, transactions: 280, tps: 28 },
};

describe('formatTps', () => {
  it('gives one decimal below ten transactions a second', () => {
    expect(formatTps(144, 60, 'en-US')).toBe('2.4');
    expect(formatTps(3, 60, 'en-US')).toBe('0.1');
  });

  it('gives whole numbers from ten, grouped as the reader\'s locale groups them', () => {
    expect(formatTps(852, 60, 'en-US')).toBe('14');
    expect(formatTps(74_400, 60, 'en-US')).toBe('1,240');
    expect(formatTps(74_400, 60, 'fi-FI')).toBe('1 240');
  });

  it('shows a rate that rounds to ten as a whole number, not as 10.0', () => {
    expect(formatTps(598, 60, 'en-US')).toBe('10');
  });

  it('says less than 0.1 for a rate that would round to zero', () => {
    expect(formatTps(1, 60, 'en-US')).toBe('<0.1');
  });
});

describe('getThroughputFigure', () => {
  it('gives the minute\'s rate, and the minute and the last ten seconds in the hint', () => {
    expect(getThroughputFigure(THROUGHPUT, 'en-US')).toEqual({
      value: '14',
      hint: [
        'Transactions per second, averaged over the last minute.',
        'That minute had 852 transactions in 120 blocks.',
        'Last 10 seconds: 28 TPS.',
      ],
    });
  });

  it('counts one transaction and one block in the singular', () => {
    const figure = getThroughputFigure({ ...THROUGHPUT, minute: { seconds: 60, blocks: 1, transactions: 1, tps: 0.02 } }, 'en-US');
    expect(figure.value).toBe('<0.1');
    expect(figure.hint[1]).toBe('That minute had 1 transaction in 1 block.');
  });

  it('says when the last ten seconds had no transactions', () => {
    const figure = getThroughputFigure({ ...THROUGHPUT, ten_seconds: { seconds: 10, blocks: 25, transactions: 0, tps: 0 } }, 'en-US');
    expect(figure.hint[2]).toBe('Last 10 seconds: no transactions.');
  });

  it('shows a dash for a minute without transactions, and the blocks that kept coming', () => {
    const minute = { seconds: 60, blocks: 138, transactions: 0, tps: 0 };
    expect(getThroughputFigure({ ...THROUGHPUT, minute }, 'en-US')).toEqual({
      value: '—',
      hint: [ 'No transactions in the last minute.', '138 blocks in that minute.' ],
    });
    expect(getThroughputFigure({ ...THROUGHPUT, minute: { ...minute, blocks: 1 } }, 'en-US').hint[1]).toBe('1 block in that minute.');
    expect(getThroughputFigure({ ...THROUGHPUT, minute: { ...minute, blocks: 0 } }, 'en-US').hint).toEqual([ 'No transactions in the last minute.' ]);
  });

  it('shows a dash when the newest indexed block is stale, whatever the minute had', () => {
    expect(getThroughputFigure({ ...THROUGHPUT, is_stale: true }, 'en-US')).toEqual({
      value: '—',
      hint: [ 'The newest indexed block is more than 5 minutes old.' ],
    });
  });

  it('shows a dash when there is no answer', () => {
    expect(getThroughputFigure(undefined, 'en-US')).toEqual({
      value: '—',
      hint: [ 'Transactions per second are not available right now.' ],
    });
  });
});
