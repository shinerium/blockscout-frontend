// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, HStack } from '@chakra-ui/react';
import React from 'react';

import type { ShineriumControlBlock } from 'src/features/chain-variants/shinerium/types/api';

import BlockEntity from 'src/slices/block/components/entity/BlockEntity';

import ShineriumControlBlockEntity from 'src/features/chain-variants/shinerium/components/ShineriumControlBlockEntity';
import { formatCommitteeChanges } from 'src/features/chain-variants/shinerium/utils/consensus';

import TimeWithTooltip from 'src/shared/date-and-time/TimeWithTooltip';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { TableCell, TableRow } from 'src/toolkit/chakra/table';
import { Truncate } from 'src/toolkit/components/truncation/Truncate';

interface Props {
  readonly item: ShineriumControlBlock;
  readonly isLoading: boolean;
}

const ControlBlocksShineriumTableItem = ({ item, isLoading }: Props) => {
  return (
    <TableRow>
      <TableCell verticalAlign="middle">
        <HStack gap={ 2 }>
          <ShineriumControlBlockEntity number={ item.number } noIcon fontWeight={ 700 } isLoading={ isLoading }/>
          <TimeWithTooltip timestamp={ item.timestamp } isLoading={ isLoading } color="text.secondary"/>
        </HStack>
      </TableCell>
      <TableCell verticalAlign="middle">
        { item.carrier_block_number === null ?
          <Skeleton loading={ isLoading } color="text.secondary">Genesis</Skeleton> :
          <BlockEntity number={ item.carrier_block_number } noIcon isLoading={ isLoading }/> }
      </TableCell>
      <TableCell verticalAlign="middle">
        <HStack gap={ 1 } minW={ 0 }>
          <Box overflow="hidden" whiteSpace="nowrap" color="text.secondary">
            <Truncate value={ item.hash } loading={ isLoading }/>
          </Box>
          <CopyToClipboard text={ item.hash } isLoading={ isLoading }/>
        </HStack>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <Skeleton loading={ isLoading } display="inline-block">{ item.committee_size }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <Skeleton loading={ isLoading } display="inline-block">{ formatCommitteeChanges(item.ended_epoch) }</Skeleton>
      </TableCell>
    </TableRow>
  );
};

export default React.memo(ControlBlocksShineriumTableItem);
