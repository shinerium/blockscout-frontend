// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { ShineriumControlBlockEndingMember } from 'src/features/chain-variants/shinerium/types/api';

import ShineriumCredited from 'src/features/chain-variants/shinerium/components/ShineriumCredited';
import { formatCountOfQcs, formatRemoval } from 'src/features/chain-variants/shinerium/utils/consensus';
import { CREDITED_HINT } from 'src/features/chain-variants/shinerium/utils/labels';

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

const CORRELATED_HINT = 'Each certificate the member did not sign counts as many times as members of its autonomous system did not sign it, ' +
  'itself included, at most f + 1';

interface Props {
  readonly members: Array<ShineriumControlBlockEndingMember>;
  readonly qcs: number | null;
  readonly isLoading: boolean;
}

interface ItemProps {
  readonly member: ShineriumControlBlockEndingMember;
  readonly qcs: number | null;
  readonly isLoading: boolean;
}

const ControlBlockShineriumEndingCommitteeItem = ({ member, qcs, isLoading }: ItemProps) => {
  return (
    <TableRow>
      <TableCell verticalAlign="middle">
        <Skeleton loading={ isLoading } display="inline-block">{ member.index }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle">
        <ControlBlockShineriumMember member={ member } isLoading={ isLoading }/>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <Skeleton loading={ isLoading } display="inline-block">{ formatCountOfQcs(member.signed, qcs) }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <Skeleton loading={ isLoading } display="inline-block">{ member.correlated ?? '-' }</Skeleton>
      </TableCell>
      <TableCell verticalAlign="middle" isNumeric>
        <ShineriumCredited figures={ member } qcs={ qcs } isLoading={ isLoading }/>
      </TableCell>
      <TableCell verticalAlign="middle">
        { member.removal ? <Tag colorPalette="orange" loading={ isLoading }>{ formatRemoval(member.removal) }</Tag> : null }
      </TableCell>
    </TableRow>
  );
};

const ControlBlockShineriumEndingCommittee = ({ members, qcs, isLoading }: Props) => {
  return (
    <TableContainerScrollable>
      <TableRoot minW="800px">
        <TableHeader>
          <TableRow>
            <TableColumnHeader width="64px">Seat</TableColumnHeader>
            <TableColumnHeader width="37%">Member</TableColumnHeader>
            <TableColumnHeader width="14%" isNumeric>Signed</TableColumnHeader>
            <TableColumnHeader width="14%" isNumeric>Correlated<Hint label={ CORRELATED_HINT } ml={ 1 }/></TableColumnHeader>
            <TableColumnHeader width="14%" isNumeric>Credited<Hint label={ CREDITED_HINT } ml={ 1 }/></TableColumnHeader>
            <TableColumnHeader width="14%">Left</TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          { members.map((member) => (
            <ControlBlockShineriumEndingCommitteeItem key={ member.index } member={ member } qcs={ qcs } isLoading={ isLoading }/>
          )) }
        </TableBody>
      </TableRoot>
    </TableContainerScrollable>
  );
};

export default React.memo(ControlBlockShineriumEndingCommittee);
