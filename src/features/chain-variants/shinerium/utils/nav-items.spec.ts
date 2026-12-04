// SPDX-License-Identifier: LicenseRef-Blockscout

import { ENVS_MAP } from 'src/config/test-utils/env-presets';

import { describe, it, expect } from 'vitest';
import withEnvs from 'vitest/utils/mockEnvs';

const WALLET_ENVS: Array<[ string, string ]> = [
  ...ENVS_MAP.shinerium,
  [ 'NEXT_PUBLIC_SHINERIUM_WALLET_URL', 'https://wallet.testnet.shinerium.org' ],
];

describe('getWalletNavItem', () => {
  it('links the Wallet page when the chain has a wallet, active on that page alone', async() => {
    await withEnvs(WALLET_ENVS, async() => {
      const { getWalletNavItem } = await import('./nav-items');

      expect(getWalletNavItem('/wallet')).toEqual({
        text: 'Wallet',
        nextRoute: { pathname: '/wallet' },
        icon: 'navigation/wallet',
        isActive: true,
      });
      expect(getWalletNavItem('/nodes')).toMatchObject({ isActive: false });
    });
  });

  it('gives no item on a Shinerium chain without a wallet', async() => {
    await withEnvs(ENVS_MAP.shinerium, async() => {
      const { getWalletNavItem } = await import('./nav-items');

      expect(getWalletNavItem('/wallet')).toBeNull();
    });
  });
});

describe('getNodesNavItem', () => {
  it('groups the three node pages, active on any of them', async() => {
    await withEnvs(ENVS_MAP.shinerium, async() => {
      const { getNodesNavItem } = await import('./nav-items');

      const item = getNodesNavItem('/node-sync');

      expect(item).toMatchObject({ text: 'Nodes', icon: 'navigation/node_sync', isActive: true });
      expect(item?.subItems).toEqual([
        { text: 'Shine nodes', nextRoute: { pathname: '/nodes' }, isActive: false },
        { text: 'Node sync', nextRoute: { pathname: '/node-sync' }, isActive: true },
        { text: 'RPC and bootnodes', nextRoute: { pathname: '/rpc' }, isActive: false },
      ]);
      expect(getNodesNavItem('/rpc')).toMatchObject({ isActive: true });
      expect(getNodesNavItem('/blocks')).toMatchObject({ isActive: false });
    });
  });

  it('gives no item on any other chain', async() => {
    await withEnvs(ENVS_MAP.beaconChain, async() => {
      const { getNodesNavItem, getWalletNavItem } = await import('./nav-items');

      expect(getNodesNavItem('/nodes')).toBeNull();
      expect(getWalletNavItem('/wallet')).toBeNull();
    });
  });
});
