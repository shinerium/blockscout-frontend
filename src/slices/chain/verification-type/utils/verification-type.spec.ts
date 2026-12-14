// SPDX-License-Identifier: LicenseRef-Blockscout

import { describe, expect, it } from 'vitest';

import { ENVS_MAP } from 'src/config/test-utils/env-presets';
import withEnvs from 'vitest/utils/mockEnvs';

describe('the chain\'s verification type', () => {
  it('on a Shinerium chain, names the block\'s miner its proposer, whose blocks are proposed and whose transactions validated', async() => {
    await withEnvs([ ...ENVS_MAP.shinerium, [ 'NEXT_PUBLIC_NETWORK_VERIFICATION_TYPE', 'validation' ] ], async() => {
      const { default: config } = await import('src/config');
      const { default: getChainValidatorTitle } = await import('./get-chain-validator-title');
      const { default: getChainValidationActionText } = await import('./get-chain-validation-action-text');

      expect(config.chain.verificationType).toBe('proposing');
      expect(getChainValidatorTitle()).toBe('block proposer');
      expect(getChainValidationActionText()).toBe('proposed');
      expect(getChainValidationActionText(config, 'transaction')).toBe('validated');
    });
  });

  it('elsewhere, takes the type the network names, the same for blocks and transactions', async() => {
    await withEnvs([ [ 'NEXT_PUBLIC_NETWORK_VERIFICATION_TYPE', 'validation' ] ], async() => {
      const { default: config } = await import('src/config');
      const { default: getChainValidatorTitle } = await import('./get-chain-validator-title');
      const { default: getChainValidationActionText } = await import('./get-chain-validation-action-text');

      expect(config.chain.verificationType).toBe('validation');
      expect(getChainValidatorTitle()).toBe('validator');
      expect(getChainValidationActionText()).toBe('validated');
      expect(getChainValidationActionText(config, 'transaction')).toBe('validated');
    });
  });
});
