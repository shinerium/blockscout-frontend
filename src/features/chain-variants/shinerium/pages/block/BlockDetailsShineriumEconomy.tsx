// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { schemas } from '@blockscout/api-types';

import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import NativeCoinValue from 'src/shared/values/entity/NativeCoinValue';

import { getShineriumBlock, isCarrier } from '../../utils/shinerium-data';

const COMMITTEE_REWARD_HINT = 'What this carrier pays for the epoch\'s validation: the committee members\' shares and ' +
  'the Proof-of-Qualification miner\'s. The funds\' shares come on top';

interface Props {
  readonly block: schemas['BlockResponse'];
  readonly isLoading: boolean;
}

const BlockDetailsShineriumEconomy = ({ block, isLoading }: Props) => {
  const data = getShineriumBlock(block);

  if (!data) {
    return null;
  }

  const reward = isCarrier(data) && data.reward && data.reward !== '0' ? data.reward : null;

  return (
    <>
      { reward && (
        <>
          <DetailedInfo.ItemLabel hint={ COMMITTEE_REWARD_HINT } isLoading={ isLoading }>
            Committee reward
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <NativeCoinValue amount={ reward } accuracy={ 0 } loading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }

      { data.total_supply && (
        <>
          <DetailedInfo.ItemLabel hint="The supply after this block, as its header gives it" isLoading={ isLoading }>
            Total supply (at block)
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <NativeCoinValue amount={ data.total_supply } loading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }
    </>
  );
};

export default React.memo(BlockDetailsShineriumEconomy);
