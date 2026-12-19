// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, GridItem, HStack } from '@chakra-ui/react';
import React from 'react';

import type { schemas } from '@blockscout/api-types';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';

import ShineriumControlBlockEntity from 'src/features/chain-variants/shinerium/components/ShineriumControlBlockEntity';
import ShineriumEpochEntity from 'src/features/chain-variants/shinerium/components/ShineriumEpochEntity';

import config from 'src/config';
import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Heading } from 'src/toolkit/chakra/heading';
import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Truncate } from 'src/toolkit/components/truncation/Truncate';

import { getBlockEpoch, getShineriumBlock, isCarrier } from '../../utils/shinerium-data';
import BlockDetailsShineriumConsensus from './BlockDetailsShineriumConsensus';

const CARRIER_CONTROL_BLOCK_HINT = 'The control block this carrier carries, which starts the next epoch: ' +
  'the number of that epoch and the control block\'s hash';
const CONTROL_BLOCK_HINT = 'The control block that starts the block\'s epoch: the number of the epoch and the control block\'s hash';

interface Props {
  readonly block: schemas['BlockResponse'];
  readonly isLoading: boolean;
}

interface EpochNumberProps {
  readonly number: number;
  readonly isLoading: boolean;
}

const BlockDetailsShineriumEpochNumber = ({ number, isLoading }: EpochNumberProps) => (
  config.features.shinerium.isEnabled ?
    <ShineriumEpochEntity number={ number } noIcon isLoading={ isLoading }/> :
    <Skeleton loading={ isLoading }>{ number }</Skeleton>
);

interface ControlBlockHashProps {
  readonly number: number;
  readonly hash: string;
  readonly isLoading: boolean;
}

const BlockDetailsShineriumControlBlockHash = ({ number, hash, isLoading }: ControlBlockHashProps) => (
  config.features.shinerium.isEnabled ?
    <ShineriumControlBlockEntity number={ number } text={ hash } noIcon isLoading={ isLoading } overflow="hidden"/> : (
      <Box overflow="hidden" color="text.secondary">
        <Truncate value={ hash } loading={ isLoading }/>
      </Box>
    )
);

const BlockDetailsShinerium = ({ block, isLoading }: Props) => {
  const data = getShineriumBlock(block);

  if (!data) {
    return null;
  }

  const epoch = getBlockEpoch(data);
  const isCarrierBlock = isCarrier(data);

  return (
    <>
      <DetailedInfo.ItemDivider/>
      <GridItem colSpan={{ base: undefined, lg: 2 }} mt={{ base: 4, lg: 0 }}>
        <Skeleton loading={ isLoading } w="fit-content">
          <Heading level="3" textStyle={{ base: 'heading.sm', lg: 'heading.md' }}>Consensus</Heading>
        </Skeleton>
      </GridItem>

      { epoch !== null && (
        <>
          <DetailedInfo.ItemLabel
            hint="The epoch the block belongs to: the number of the control block that seats the epoch's committee"
            isLoading={ isLoading }
          >
            Epoch
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <BlockDetailsShineriumEpochNumber number={ epoch } isLoading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }

      { typeof data.view === 'number' && (
        <>
          <DetailedInfo.ItemLabel hint="The consensus round of the epoch that made the block" isLoading={ isLoading }>
            View
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <Skeleton loading={ isLoading }>{ data.view }</Skeleton>
          </DetailedInfo.ItemValue>
        </>
      ) }

      { typeof data.view === 'number' && config.features.shinerium.isEnabled && (
        <BlockDetailsShineriumConsensus height={ block.height } isLoading={ isLoading }/>
      ) }

      { data.control_block_number !== null && (
        <>
          <DetailedInfo.ItemLabel hint={ isCarrierBlock ? CARRIER_CONTROL_BLOCK_HINT : CONTROL_BLOCK_HINT } isLoading={ isLoading }>
            Control block
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue flexWrap="nowrap" columnGap={ 2 }>
            <HStack gap={ 1 } flexShrink={ 0 }>
              <Skeleton loading={ isLoading }>Epoch</Skeleton>
              <BlockDetailsShineriumEpochNumber number={ data.control_block_number } isLoading={ isLoading }/>
            </HStack>
            { data.control_block_hash && (
              <>
                <Skeleton loading={ isLoading } color="text.secondary" flexShrink={ 0 }>·</Skeleton>
                <BlockDetailsShineriumControlBlockHash
                  number={ data.control_block_number }
                  hash={ data.control_block_hash }
                  isLoading={ isLoading }
                />
                <CopyToClipboard text={ data.control_block_hash } isLoading={ isLoading }/>
              </>
            ) }
          </DetailedInfo.ItemValue>
        </>
      ) }

      { data.poq_miner_hash && (
        <>
          <DetailedInfo.ItemLabel
            hint="The epoch's Proof-of-Qualification miner"
            isLoading={ isLoading }
          >
            PoQ miner
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <AddressEntity address={{ hash: data.poq_miner_hash }} isLoading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }
    </>
  );
};

export default React.memo(BlockDetailsShinerium);
