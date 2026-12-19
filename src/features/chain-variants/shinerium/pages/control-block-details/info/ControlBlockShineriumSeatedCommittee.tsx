// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { ShineriumControlBlockSeatedMember } from 'src/features/chain-variants/shinerium/types/api';

import { MISSED_BY_HINT, SLOW_HINT } from 'src/features/chain-variants/shinerium/utils/labels';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import {
  TableBody,
  TableCell,
  TableColumnHeader,
  TableContainerScrollable,
  TableHeader,
  TableRoot,
  TableRow,
} from 'src/toolkit/chakra/table';
import { Tag } from 'src/toolkit/chakra/tag';
import { Hint } from 'src/toolkit/components/Hint/Hint';

import ControlBlockShineriumMember from './ControlBlockShineriumMember';

interface Props {
  readonly members: Array<ShineriumControlBlockSeatedMember>;
  readonly isLoading: boolean;
}

interface ItemProps {
  readonly member: ShineriumControlBlockSeatedMember;
  readonly isLoading: boolean;
}

const ControlBlockShineriumSeatedCommitteeItem = ({ member, isLoading }: ItemProps) => {
  return (
    <TableRow>
      <TableCell verticalAlign="middle">
        <Skeleton loading={ isLoading } display="inline-block">{ member.index }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle">
        <ControlBlockShineriumMember member={ member } isLoading={ isLoading }/>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <Skeleton loading={ isLoading } display="inline-block">{ member.missed_by ?? '-' }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <Skeleton loading={ isLoading } display="inline-block">{ member.slow ?? '-' }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle">
        { member.is_joined ? <Tag colorPalette="green" loading={ isLoading }>Joined</Tag> : null }
      </TableCell>
    </TableRow>
  );
};

const ControlBlockShineriumSeatedCommittee = ({ members, isLoading }: Props) => {
  return (
    <TableContainerScrollable>
      <TableRoot minW="640px">
        <TableHeader>
          <TableRow>
            <TableColumnHeader width="64px">Seat</TableColumnHeader>
            <TableColumnHeader width="45%">Member</TableColumnHeader>
            <TableColumnHeader width="16%" isNumeric>Missed by<Hint label={ MISSED_BY_HINT } ml={ 1 }/></TableColumnHeader>
            <TableColumnHeader width="16%" isNumeric>Slow<Hint label={ SLOW_HINT } ml={ 1 }/></TableColumnHeader>
            <TableColumnHeader width="16%">New</TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          { members.map((member) => (
            <ControlBlockShineriumSeatedCommitteeItem key={ member.index } member={ member } isLoading={ isLoading }/>
          )) }
        </TableBody>
      </TableRoot>
    </TableContainerScrollable>
  );
};

export default React.memo(ControlBlockShineriumSeatedCommittee);
