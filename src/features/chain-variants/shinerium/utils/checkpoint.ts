// SPDX-License-Identifier: LicenseRef-Blockscout

import { DAY, SECOND } from 'src/toolkit/utils/consts';

export const CHECKPOINT_MAX_AGE = 7 * DAY;
export const CHECKPOINT_MAX_AGE_LIMIT = 14 * DAY;

export function getCheckpointUsableUntil(time: number, maxAge: number): number {
  return time * SECOND + maxAge;
}

export function getCheckpointFlag(checkpoint: string): string {
  return `--checkpoint ${ checkpoint }`;
}

export function getCheckpointNodeArgs(checkpoint: string): string {
  return [ 'NODE_ARGS=(', `  ${ getCheckpointFlag(checkpoint) }`, ')' ].join('\n');
}

export function toQuantity(value: number): string {
  return `0x${ value.toString(16) }`;
}

export function getCheckpointRpcCommand(rpcUrl: string, blockNumber: number): string {
  const body = JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_getBlockByNumber',
    params: [ toQuantity(blockNumber), false ],
  });

  return [
    `curl -s ${ rpcUrl } -H 'Content-Type: application/json' \\`,
    `  -d '${ body }' \\`,
    '  | jq \'{number: .result.number, hash: .result.hash, timestamp: .result.timestamp}\'',
  ].join('\n');
}

export function getCheckpointJsonCommand(url: string): string {
  return `curl -s ${ url } | jq -r .checkpoint`;
}
