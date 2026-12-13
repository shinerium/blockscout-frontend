// SPDX-License-Identifier: LicenseRef-Blockscout

import type { ShineriumThroughput, ShineriumThroughputWindow } from 'src/features/chain-variants/shinerium/types/api';

import { mdash } from 'src/toolkit/utils/htmlEntities';

const SMALLEST_SHOWN_TPS = 0.1;
const WHOLE_NUMBERS_FROM_TPS = 10;

export interface ThroughputFigure {
  readonly value: string;
  readonly hint: ReadonlyArray<string>;
}

export function formatTps(transactions: number, seconds: number, locale: Intl.LocalesArgument): string {
  const tps = transactions / seconds;
  const tenths = Math.round(tps * 10) / 10;

  if (tenths < SMALLEST_SHOWN_TPS) {
    return `<${ SMALLEST_SHOWN_TPS }`;
  }
  if (tenths < WHOLE_NUMBERS_FROM_TPS) {
    return tenths.toFixed(1);
  }
  return Math.round(tps).toLocaleString(locale);
}

function countOf(count: number, noun: string, locale: Intl.LocalesArgument): string {
  return `${ count.toLocaleString(locale) } ${ count === 1 ? noun : `${ noun }s` }`;
}

function getMinuteBlocksLine(minute: ShineriumThroughputWindow, locale: Intl.LocalesArgument): ReadonlyArray<string> {
  if (minute.blocks === 0) {
    return [];
  }
  return [ `${ countOf(minute.blocks, 'block', locale) } in that minute.` ];
}

function getTenSecondsLine(tenSeconds: ShineriumThroughputWindow, locale: Intl.LocalesArgument): string {
  if (tenSeconds.transactions === 0) {
    return 'Last 10 seconds: no transactions.';
  }
  return `Last 10 seconds: ${ formatTps(tenSeconds.transactions, tenSeconds.seconds, locale) } TPS.`;
}

export function getThroughputFigure(data: ShineriumThroughput | undefined, locale: Intl.LocalesArgument): ThroughputFigure {
  if (!data) {
    return { value: mdash, hint: [ 'Transactions per second are not available right now.' ] };
  }
  if (data.is_stale) {
    return { value: mdash, hint: [ 'The newest indexed block is more than 5 minutes old.' ] };
  }

  const { minute, ten_seconds: tenSeconds } = data;

  if (minute.transactions === 0) {
    return { value: mdash, hint: [ 'No transactions in the last minute.', ...getMinuteBlocksLine(minute, locale) ] };
  }

  return {
    value: formatTps(minute.transactions, minute.seconds, locale),
    hint: [
      'Transactions per second, averaged over the last minute.',
      `That minute had ${ countOf(minute.transactions, 'transaction', locale) } in ${ countOf(minute.blocks, 'block', locale) }.`,
      getTenSecondsLine(tenSeconds, locale),
    ],
  };
}
