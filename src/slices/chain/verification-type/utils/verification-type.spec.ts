// SPDX-License-Identifier: LicenseRef-Blockscout

import { ENVS_MAP } from 'src/config/test-utils/env-presets';

import { describe, expect, it } from 'vitest';
import withEnvs from 'vitest/utils/mockEnvs';

const readVerification = (envs: Array<[ string, string ]>) => withEnvs(envs, async() => {
  const config = (await import('src/config')).default;
  const getChainValidatorTitle = (await import('./get-chain-validator-title')).default;
  const getChainValidationActionText = (await import('./get-chain-validation-action-text')).default;

  return {
    type: config.chain.verificationType,
    title: getChainValidatorTitle(),
    blocks: getChainValidationActionText(),
    transactions: getChainValidationActionText(config, 'transaction'),
  };
});

describe('the chain\'s verification type', () => {
  it('on a Shinerium chain, names the block\'s miner its proposer, whose blocks are proposed and whose transactions validated', async() => {
    expect(await readVerification([ ...ENVS_MAP.shinerium, [ 'NEXT_PUBLIC_NETWORK_VERIFICATION_TYPE', 'validation' ] ])).toEqual({
      type: 'proposing',
      title: 'block proposer',
      blocks: 'proposed',
      transactions: 'validated',
    });
  });

  it('elsewhere, takes the type the network names, the same for blocks and transactions', async() => {
    expect(await readVerification([ [ 'NEXT_PUBLIC_NETWORK_VERIFICATION_TYPE', 'validation' ] ])).toEqual({
      type: 'validation',
      title: 'validator',
      blocks: 'validated',
      transactions: 'validated',
    });
  });
});
