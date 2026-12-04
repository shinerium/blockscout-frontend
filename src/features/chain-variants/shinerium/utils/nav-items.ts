// SPDX-License-Identifier: LicenseRef-Blockscout

import type { Route } from 'nextjs-routes';

import type { NavGroupItem, NavItem } from 'src/shell/navigation/types';

import config from 'src/config';

export function getWalletNavItem(pathname: Route['pathname']): NavItem | null {
  const feature = config.features.shinerium;

  if (!feature.isEnabled || !feature.walletUrl) {
    return null;
  }

  return {
    text: 'Wallet',
    nextRoute: { pathname: '/wallet' },
    icon: 'navigation/wallet',
    isActive: pathname === '/wallet',
  };
}

export function getNodesNavItem(pathname: Route['pathname']): NavGroupItem | null {
  if (!config.features.shinerium.isEnabled) {
    return null;
  }

  return {
    text: 'Nodes',
    icon: 'navigation/node_sync',
    isActive: pathname === '/nodes' || pathname === '/node-sync' || pathname === '/rpc',
    subItems: [
      {
        text: 'Shine nodes',
        nextRoute: { pathname: '/nodes' },
        isActive: pathname === '/nodes',
      },
      {
        text: 'Node sync',
        nextRoute: { pathname: '/node-sync' },
        isActive: pathname === '/node-sync',
      },
      {
        text: 'RPC and bootnodes',
        nextRoute: { pathname: '/rpc' },
        isActive: pathname === '/rpc',
      },
    ],
  };
}
