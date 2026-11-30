// SPDX-License-Identifier: LicenseRef-Blockscout

import { describe, it, expect } from 'vitest';

import {
  CHECKPOINT_MAX_AGE,
  CHECKPOINT_MAX_AGE_LIMIT,
  getCheckpointFlag,
  getCheckpointJsonCommand,
  getCheckpointNodeArgs,
  getCheckpointRpcCommand,
  toQuantity,
} from './checkpoint';

const CHECKPOINT = '1146030:0xb5814956101f749813b2e1e7f20932c003ed5f5644077fa9ea6173d304cc6557:1795968362';

describe('getCheckpointFlag', () => {
  it('gives the flag a node is started with', () => {
    expect(getCheckpointFlag(CHECKPOINT)).toBe(`--checkpoint ${ CHECKPOINT }`);
  });
});

describe('getCheckpointNodeArgs', () => {
  it('gives the lines of shinenode.env that carry it', () => {
    expect(getCheckpointNodeArgs(CHECKPOINT)).toBe(`NODE_ARGS=(\n  --checkpoint ${ CHECKPOINT }\n)`);
  });
});

describe('toQuantity', () => {
  it('writes a number as the JSON-RPC does', () => {
    expect(toQuantity(1146030)).toBe('0x117cae');
    expect(toQuantity(1795968362)).toBe('0x6b0c4d6a');
    expect(toQuantity(0)).toBe('0x0');
  });
});

describe('getCheckpointRpcCommand', () => {
  it('asks a second node for the block of that number', () => {
    expect(getCheckpointRpcCommand('https://rpc.testnet.shinerium.org', 1146030)).toBe([
      'curl -s https://rpc.testnet.shinerium.org -H \'Content-Type: application/json\' \\',
      '  -d \'{"jsonrpc":"2.0","id":1,"method":"eth_getBlockByNumber","params":["0x117cae",false]}\' \\',
      '  | jq \'{number: .result.number, hash: .result.hash, timestamp: .result.timestamp}\'',
    ].join('\n'));
  });
});

describe('getCheckpointJsonCommand', () => {
  it('reads the checkpoint from the explorer for a script', () => {
    expect(getCheckpointJsonCommand('https://scan.testnet.shinerium.org/api/v2/shinerium/checkpoint'))
      .toBe('curl -s https://scan.testnet.shinerium.org/api/v2/shinerium/checkpoint | jq -r .checkpoint');
  });
});

describe('the checkpoint age limits', () => {
  it('are the node\'s: 7 days, and 14 days at most with --checkpoint.maxage', () => {
    expect(CHECKPOINT_MAX_AGE).toBe(604_800_000);
    expect(CHECKPOINT_MAX_AGE_LIMIT).toBe(1_209_600_000);
  });
});
