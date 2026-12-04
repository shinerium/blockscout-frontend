// SPDX-License-Identifier: LicenseRef-Blockscout

import type { ShineriumNodeRelease, ShineriumWalletRelease } from './types/config';

import { getEnvValue, parseEnvJson } from 'src/config/utils/envs';
import type { Feature } from 'src/config/utils/features';

const title = 'Shinerium chain';

const config: Feature<{
  walletUrl: string | undefined;
  walletRelease: ShineriumWalletRelease | null;
  nodeRelease: ShineriumNodeRelease | null;
  rpcWsUrl: string | undefined;
  bootnodes: Array<string>;
}> = (() => {
  if (getEnvValue('NEXT_PUBLIC_SHINERIUM_ENABLED') === 'true') {
    return Object.freeze({
      title,
      isEnabled: true,
      walletUrl: getEnvValue('NEXT_PUBLIC_SHINERIUM_WALLET_URL'),
      walletRelease: parseEnvJson<ShineriumWalletRelease>(getEnvValue('NEXT_PUBLIC_SHINERIUM_WALLET_RELEASE')),
      nodeRelease: parseEnvJson<ShineriumNodeRelease>(getEnvValue('NEXT_PUBLIC_SHINERIUM_NODE_RELEASE')),
      rpcWsUrl: getEnvValue('NEXT_PUBLIC_SHINERIUM_RPC_WS_URL'),
      bootnodes: parseEnvJson<Array<string>>(getEnvValue('NEXT_PUBLIC_SHINERIUM_BOOTNODES')) ?? [],
    });
  }

  return Object.freeze({
    title,
    isEnabled: false,
  });
})();

export default config;
