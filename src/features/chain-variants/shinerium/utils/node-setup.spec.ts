// SPDX-License-Identifier: LicenseRef-Blockscout

import { describe, it, expect } from 'vitest';

import { getBootnodesToml, getEnodeHost, getInstallCommands } from './node-setup';

const NODE_ID = 'fdeabf73c9ff9e1696a839ec5165b0cb932aa9b094a90f623838ec4a216aeeb35c8a1688838b8109f7c124927c4553fa11b5a621bba70fb8c309a0bab3b6ee2b';
const ENODE = `enode://${ NODE_ID }@boot01.shinerium.org:15019`;

describe('getInstallCommands', () => {
  it('checks the installer against the release\'s signature before it runs it', () => {
    expect(getInstallCommands('https://get.shinerium.org/shine/', 'node-release-testnet@shinerium.org')).toBe([
      'B=https://get.shinerium.org/shine',
      'curl --fail --show-error --proto \'=https\' --proto-redir \'=https\' \\',
      '  -O $B/installShine.sh -O $B/SHA256SUMS -O $B/SHA256SUMS.sig -O $B/release-signers',
      'awk \'!/^#/ && NF { l = $3; for (i = 4; i <= NF; i++) l = l " " $i; print l }\' release-signers | ssh-keygen -lf -',
      'ssh-keygen -Y verify -f release-signers -I release@shinerium.org -n node-release-testnet@shinerium.org \\',
      '  -s SHA256SUMS.sig < SHA256SUMS',
      'grep \' installShine.sh$\' SHA256SUMS | sha256sum -c',
      'sh -n installShine.sh && sh installShine.sh',
    ].join('\n'));
  });
});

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
