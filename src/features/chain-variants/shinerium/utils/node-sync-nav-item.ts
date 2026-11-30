// SPDX-License-Identifier: LicenseRef-Blockscout

import type { Route } from 'nextjs-routes';

import type { NavItem } from 'src/shell/navigation/types';

import config from 'src/config';

export function getNodeSyncNavItem(pathname: Route['pathname']): NavItem | null {
  if (!config.features.shinerium.isEnabled) {
    return null;
  }

  return {
    text: 'Node sync',
    nextRoute: { pathname: '/node-sync' },
    icon: 'refresh',
    isActive: pathname === '/node-sync',
  };
}
