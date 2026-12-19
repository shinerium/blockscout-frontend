// SPDX-License-Identifier: LicenseRef-Blockscout

import { describe, it, expect } from 'vitest';

import { getBootnodesToml, getEnodeHost } from './node-setup';

const NODE_ID = 'fdeabf73c9ff9e1696a839ec5165b0cb932aa9b094a90f623838ec4a216aeeb35c8a1688838b8109f7c124927c4553fa11b5a621bba70fb8c309a0bab3b6ee2b';
const ENODE = `enode://${ NODE_ID }@boot01.shinerium.org:15019`;

describe('getBootnodesToml', () => {
  it('lists the bootnodes as shine.toml has them', () => {
    expect(getBootnodesToml([ ENODE ])).toBe([
      '[BaseNode.P2P]',
      'BootstrapNodes = [',
      `  "${ ENODE }",`,
      ']',
    ].join('\n'));
  });
});

describe('getEnodeHost', () => {
  it('gives the host of an enode URL', () => {
    expect(getEnodeHost(ENODE)).toBe('boot01.shinerium.org');
    expect(getEnodeHost(`${ ENODE }?discport=30301`)).toBe('boot01.shinerium.org');
  });

  it('gives nothing for a string without a host and a port', () => {
    expect(getEnodeHost('enode://abc')).toBeUndefined();
  });
});
