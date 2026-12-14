// SPDX-License-Identifier: LicenseRef-Blockscout

import type { StackProps } from '@chakra-ui/react';
import { HStack } from '@chakra-ui/react';
import React from 'react';

import useApiQuery from 'src/api/hooks/useApiQuery';

import ShineriumValidatorEntity from 'src/features/chain-variants/shinerium/components/ShineriumValidatorEntity';
import { SHINERIUM_BLOCK_CONSENSUS } from 'src/features/chain-variants/shinerium/stubs';

import config from 'src/config';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

const feature = config.features.shinerium;

interface Props extends StackProps {
  readonly height: number;
  readonly isLoading: boolean;
}

const BlockShineriumProposerSeat = ({ height, isLoading, ...rest }: Props) => {
  const query = useApiQuery('core:shinerium_block_consensus', {
    pathParams: { height_or_hash: String(height) },
    queryOptions: {
      enabled: feature.isEnabled && !isLoading,
      placeholderData: SHINERIUM_BLOCK_CONSENSUS,
    },
  });

  const proposer = query.data?.proposer;
  if (!feature.isEnabled || query.isError || !proposer) {
    return null;
  }

  const isDataLoading = isLoading || query.isPlaceholderData;
  const label = `Seat ${ proposer.index }`;

  return (
    <HStack gap={ 2 } flexShrink={ 0 } { ...rest }>
      { proposer.identity ? (
        <ShineriumValidatorEntity identity={ proposer.identity } label={ label } noIcon noCopy isLoading={ isDataLoading }/>
      ) : (
        <Skeleton loading={ isDataLoading }>{ label }</Skeleton>
      ) }
      <Skeleton loading={ isDataLoading } color="text.secondary">·</Skeleton>
    </HStack>
  );
};

export default React.memo(BlockShineriumProposerSeat);
