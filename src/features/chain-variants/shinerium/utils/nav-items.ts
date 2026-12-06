// SPDX-License-Identifier: LicenseRef-Blockscout

import type { Route } from 'nextjs-routes';

import type { NavGroupItem, NavItem } from 'src/shell/navigation/types';

import config from 'src/config';
import type { IconName } from 'src/sprite/SpriteIcon';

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
    icon: 'navigation/nodes',
    isActive: pathname === '/nodes' || pathname === '/node-sync' || pathname === '/rpc',
    subItems: [
      {
        text: 'Shine releases',
        nextRoute: { pathname: '/nodes' },
        icon: 'navigation/shine_node',
        isActive: pathname === '/nodes',
      },
      {
        text: 'Sync checkpoint',
        nextRoute: { pathname: '/node-sync' },
        icon: 'navigation/node_sync',
        isActive: pathname === '/node-sync',
      },
      {
        text: 'RPC and bootnodes',
        nextRoute: { pathname: '/rpc' },
        icon: 'navigation/rpc_bootnodes',
        isActive: pathname === '/rpc',
      },
    ],
  };
}

export function getVerifyContractNavIcon(): IconName | undefined {
  return config.features.shinerium.isEnabled ? 'navigation/verify_contract' : undefined;
}
