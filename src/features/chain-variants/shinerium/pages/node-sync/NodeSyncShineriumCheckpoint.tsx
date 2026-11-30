// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Code, Flex, HStack } from '@chakra-ui/react';
import React from 'react';

import type { ShineriumCheckpoint } from 'src/features/chain-variants/shinerium/types/api';

import BlockEntity from 'src/slices/block/components/entity/BlockEntity';

import ShineriumEpochEntity from 'src/features/chain-variants/shinerium/components/ShineriumEpochEntity';
import {
  CHECKPOINT_MAX_AGE,
  CHECKPOINT_MAX_AGE_LIMIT,
  getCheckpointFlag,
  getCheckpointUsableUntil,
} from 'src/features/chain-variants/shinerium/utils/checkpoint';

import config from 'src/config';
import Time from 'src/shared/date-and-time/Time';
import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import DetailedInfoTimestamp from 'src/shared/detailed-info/DetailedInfoTimestamp';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';
import TextSeparator from 'src/shared/texts/TextSeparator';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Tag } from 'src/toolkit/chakra/tag';
import { Truncate } from 'src/toolkit/components/truncation/Truncate';

import NodeSyncShineriumCopyButton from './NodeSyncShineriumCopyButton';

interface Props {
  readonly data: ShineriumCheckpoint;
  readonly isLoading: boolean;
}

const NodeSyncShineriumCheckpoint = ({ data, isLoading }: Props) => {
  return (
    <>
      <Skeleton loading={ isLoading } w="100%">
        <Box
          bgColor={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' }}
          borderRadius="base"
          p={{ base: 3, lg: 4 }}
        >
          <Code display="block" bgColor="transparent" p={ 0 } whiteSpace="pre-wrap" wordBreak="break-all" textStyle="md">
            { data.checkpoint }
          </Code>
        </Box>
      </Skeleton>
      <Flex mt={ 3 } mb={ 6 } gap={ 3 } flexWrap="wrap">
        <NodeSyncShineriumCopyButton text={ data.checkpoint } label="Copy value" isLoading={ isLoading }/>
        <NodeSyncShineriumCopyButton text={ getCheckpointFlag(data.checkpoint) } label="Copy flag" isLoading={ isLoading }/>
      </Flex>

      <DetailedInfo.Container templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(min-content, 200px) minmax(0, 1fr)' }}>
        <DetailedInfo.ItemLabel hint="The block the checkpoint names: the final block that ended the previous epoch" isLoading={ isLoading }>
          Block
        </DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <BlockEntity number={ data.number } isLoading={ isLoading }/>
        </DetailedInfo.ItemValue>

        { data.epoch !== null && (
          <>
            <DetailedInfo.ItemLabel hint="The epoch that starts on the block" isLoading={ isLoading }>
              Epoch
            </DetailedInfo.ItemLabel>
            <DetailedInfo.ItemValue>
              <ShineriumEpochEntity number={ data.epoch } isLoading={ isLoading }/>
            </DetailedInfo.ItemValue>
          </>
        ) }

        <DetailedInfo.ItemLabel hint="The block's hash" isLoading={ isLoading }>
          Hash
        </DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue flexWrap="nowrap">
          <Box overflow="hidden">
            <Truncate value={ data.hash } loading={ isLoading }/>
          </Box>
          <CopyToClipboard text={ data.hash } isLoading={ isLoading }/>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel hint="The block's time, from which a node counts the checkpoint's age" isLoading={ isLoading }>
          Time
        </DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <DetailedInfoTimestamp timestamp={ data.timestamp } isLoading={ isLoading }/>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel
          hint="A node starts from a checkpoint up to 7 days old, or up to 14 days old with --checkpoint.maxage 336h, which no setting goes beyond"
          isLoading={ isLoading }
        >
          Usable until
        </DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue multiRow>
          <Skeleton loading={ isLoading } display="flex" flexWrap="wrap" columnGap={ 1 }>
            <Time timestamp={ getCheckpointUsableUntil(data.time, CHECKPOINT_MAX_AGE) }/>
            <Box as="span" color="text.secondary">by default</Box>
            <TextSeparator/>
            <Time timestamp={ getCheckpointUsableUntil(data.time, CHECKPOINT_MAX_AGE_LIMIT) }/>
            <Box as="span" color="text.secondary">with --checkpoint.maxage 336h</Box>
          </Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel
          hint="Whether the explorer has indexed the block on its own chain with the same hash and time"
          isLoading={ isLoading }
        >
          Explorer&apos;s index
        </DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <Skeleton loading={ isLoading } display="flex" alignItems="center" columnGap={ 2 }>
            <SpriteIcon
              name={ data.is_indexed ? 'status/success' : 'status/warning' }
              boxSize={ 5 }
              color={ data.is_indexed ? 'green.500' : 'orange.400' }
            />
            { data.is_indexed ? 'The same block, hash and time' : 'Not indexed yet: wait a moment, or compare with a second source' }
          </Skeleton>
        </DetailedInfo.ItemValue>

        <DetailedInfo.ItemLabel hint="A checkpoint belongs to one chain" isLoading={ isLoading }>
          Network
        </DetailedInfo.ItemLabel>
        <DetailedInfo.ItemValue>
          <HStack gap={ 2 }>
            <Skeleton loading={ isLoading }>{ `${ config.chain.name } · chain ID ${ config.chain.id }` }</Skeleton>
            { config.chain.isTestnet && <Tag loading={ isLoading }>Testnet</Tag> }
          </HStack>
        </DetailedInfo.ItemValue>

        { data.genesis_hash && (
          <>
            <DetailedInfo.ItemLabel
              hint="The chain's block 0. After a network reset it is another block, and a checkpoint from before no longer applies"
              isLoading={ isLoading }
            >
              Genesis block
            </DetailedInfo.ItemLabel>
            <DetailedInfo.ItemValue flexWrap="nowrap" columnGap={ 2 }>
              <BlockEntity number={ 0 } isLoading={ isLoading } noIcon flexShrink={ 0 }/>
              <Box overflow="hidden" color="text.secondary">
                <Truncate value={ data.genesis_hash } loading={ isLoading }/>
              </Box>
              <CopyToClipboard text={ data.genesis_hash } isLoading={ isLoading } ml={ 0 }/>
            </DetailedInfo.ItemValue>
          </>
        ) }
      </DetailedInfo.Container>
    </>
  );
};

export default React.memo(NodeSyncShineriumCheckpoint);
