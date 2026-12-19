// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import BigNumber from 'bignumber.js';
import React from 'react';

import type { ShineriumControlBlockDetailed } from 'src/features/chain-variants/shinerium/types/api';

import AddressEntity from 'src/slices/address/components/entity/AddressEntity';
import BlockEntity from 'src/slices/block/components/entity/BlockEntity';

import ShineriumControlBlockEntity from 'src/features/chain-variants/shinerium/components/ShineriumControlBlockEntity';
import { formatShare, getEpochParticipation } from 'src/features/chain-variants/shinerium/utils/consensus';
import {
  EPOCH_QCS_HINT,
  POQ_MINER_HINT,
  QUALIFICATION_DIFFICULTY_HINT,
} from 'src/features/chain-variants/shinerium/utils/labels';

import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import DetailedInfoTimestamp from 'src/shared/detailed-info/DetailedInfoTimestamp';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Truncate } from 'src/toolkit/components/truncation/Truncate';

const RECORD_HINT = `What the control block records of the epoch it ends. ${ EPOCH_QCS_HINT }`;

interface Props {
  readonly data: ShineriumControlBlockDetailed;
  readonly isLoading: boolean;
}

const ControlBlockShineriumFields = ({ data, isLoading }: Props) => {
  const ended = data.ended_epoch;
  const participation = ended ? getEpochParticipation(ended.signed, ended.qcs, data.ending_committee.length) : null;

  return (
    <DetailedInfo.Container templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(min-content, 200px) minmax(0, 1fr)' }}>
      <DetailedInfo.ItemLabel hint="When the control block was made" isLoading={ isLoading }>
        Time
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue>
        <DetailedInfoTimestamp timestamp={ data.timestamp } isLoading={ isLoading }/>
      </DetailedInfo.ItemValue>

      <DetailedInfo.ItemLabel hint="The control block's hash" isLoading={ isLoading }>
        Hash
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue flexWrap="nowrap">
        <Box overflow="hidden">
          <Truncate value={ data.hash } loading={ isLoading }/>
        </Box>
        <CopyToClipboard text={ data.hash } isLoading={ isLoading }/>
      </DetailedInfo.ItemValue>

      { data.parent_hash && data.number > 0 && (
        <>
          <DetailedInfo.ItemLabel hint="The control block before it" isLoading={ isLoading }>
            Parent hash
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue flexWrap="nowrap">
            <ShineriumControlBlockEntity
              number={ data.number - 1 }
              text={ data.parent_hash }
              noIcon
              isLoading={ isLoading }
              overflow="hidden"
            />
            <CopyToClipboard text={ data.parent_hash } isLoading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }

      { data.carrier_block_number !== null && (
        <>
          <DetailedInfo.ItemLabel hint="The block that carries the control block, the last of the epoch it ends" isLoading={ isLoading }>
            Carried by
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <BlockEntity number={ data.carrier_block_number } isLoading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }

      { data.qualification_difficulty !== null && (
        <>
          <DetailedInfo.ItemLabel hint={ QUALIFICATION_DIFFICULTY_HINT } isLoading={ isLoading }>
            Qualification difficulty
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue overflow="hidden">
            <Truncate value={ BigNumber(data.qualification_difficulty).toFormat() } loading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }

      { data.poq_miner_hash && (
        <>
          <DetailedInfo.ItemLabel hint={ POQ_MINER_HINT } isLoading={ isLoading }>
            PoQ miner
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <AddressEntity address={{ hash: data.poq_miner_hash }} isLoading={ isLoading }/>
          </DetailedInfo.ItemValue>
        </>
      ) }

      <DetailedInfo.ItemLabel hint="The committee the control block seats, by its size and hash" isLoading={ isLoading }>
        Committee
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue flexWrap="nowrap" columnGap={ 2 }>
        <Skeleton loading={ isLoading } flexShrink={ 0 }>{ data.committee_size } members</Skeleton>
        { data.committee_hash && (
          <>
            <Box overflow="hidden" color="text.secondary">
              <Truncate value={ data.committee_hash } loading={ isLoading }/>
            </Box>
            <CopyToClipboard text={ data.committee_hash } isLoading={ isLoading }/>
          </>
        ) }
      </DetailedInfo.ItemValue>

      { ended && ended.qcs !== null && (
        <>
          <DetailedInfo.ItemLabel hint={ RECORD_HINT } isLoading={ isLoading }>
            { `Epoch ${ ended.number }'s record` }
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue flexDirection="column" alignItems="flex-start" rowGap={ 1 }>
            <Skeleton loading={ isLoading }>
              { ended.qcs } quorum certificates, { formatShare(participation) } signed
            </Skeleton>
            <Skeleton loading={ isLoading } color="text.secondary">
              Joined { ended.joined_count ?? 0 } / left { ended.removed_count ?? 0 }
              { ended.absent_kept ? `, ${ ended.absent_kept } absent but kept` : '' }
            </Skeleton>
          </DetailedInfo.ItemValue>
        </>
      ) }
    </DetailedInfo.Container>
  );
};

export default React.memo(ControlBlockShineriumFields);
