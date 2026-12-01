// SPDX-License-Identifier: LicenseRef-Blockscout

import { ENVS_MAP } from 'src/config/test-utils/env-presets';

import { describe, it, expect } from 'vitest';
import withEnvs from 'vitest/utils/mockEnvs';

describe('getNodeSyncNavItem', () => {
  it('links the Node sync page on a Shinerium chain, active on that page alone', async() => {
    await withEnvs(ENVS_MAP.shinerium, async() => {
      const { getNodeSyncNavItem } = await import('./node-sync-nav-item');

      expect(getNodeSyncNavItem('/node-sync')).toEqual({
        text: 'Node sync',
        nextRoute: { pathname: '/node-sync' },
        icon: 'navigation/node_sync',
        isActive: true,
      });
      expect(getNodeSyncNavItem('/blocks')).toMatchObject({ isActive: false });
    });
  });

  it('gives no item on any other chain', async() => {
    await withEnvs(ENVS_MAP.beaconChain, async() => {
      const { getNodeSyncNavItem } = await import('./node-sync-nav-item');

      expect(getNodeSyncNavItem('/node-sync')).toBeNull();
    });
  });
});
