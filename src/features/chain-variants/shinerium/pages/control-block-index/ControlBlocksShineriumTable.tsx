// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { ShineriumControlBlock } from 'src/features/chain-variants/shinerium/types/api';

import useLazyRenderedList from 'src/shared/lists/useLazyRenderedList';

import { TableBody, TableColumnHeader, TableHeaderSticky, TableRoot, TableRow } from 'src/toolkit/chakra/table';
import { Hint } from 'src/toolkit/components/Hint/Hint';

import ControlBlocksShineriumTableItem from './ControlBlocksShineriumTableItem';

const NUMBER_HINT = 'A control block starts the epoch of its number and seats its committee; the link opens that epoch';
const CARRIER_HINT = 'The block that carries the control block: the last block of the epoch before';
const COMMITTEE_HINT = 'The members of the committee the control block seats';
const CHANGES_HINT = 'The nodes that joined the committee and the members that left it with this control block, ' +
  'from the record it carries of the epoch it ends';

interface Props {
  readonly data: Array<ShineriumControlBlock>;
  readonly isLoading: boolean;
  readonly top: number;
  readonly resetKey: string;
}

const ControlBlocksShineriumTable = ({ data, isLoading, top, resetKey }: Props) => {
  const { cutRef, renderedItemsNum } = useLazyRenderedList({ list: data, isEnabled: !isLoading, resetKey });

  return (
    <TableRoot minW="800px">
      <TableHeaderSticky top={ top }>
        <TableRow>
          <TableColumnHeader width="20%">Control block<Hint label={ NUMBER_HINT } ml={ 1 }/></TableColumnHeader>
          <TableColumnHeader width="16%">Carrier block<Hint label={ CARRIER_HINT } ml={ 1 }/></TableColumnHeader>
          <TableColumnHeader width="36%">Hash</TableColumnHeader>
          <TableColumnHeader width="13%" isNumeric>Committee<Hint label={ COMMITTEE_HINT } ml={ 1 }/></TableColumnHeader>
          <TableColumnHeader width="15%" isNumeric>Joined / left<Hint label={ CHANGES_HINT } ml={ 1 }/></TableColumnHeader>
        </TableRow>
      </TableHeaderSticky>
      <TableBody>
        { data.slice(0, renderedItemsNum).map((item, index) => (
          <ControlBlocksShineriumTableItem key={ item.number + (isLoading ? `_${ index }` : '') } item={ item } isLoading={ isLoading }/>
        )) }
        <TableRow ref={ cutRef }/>
      </TableBody>
    </TableRoot>
  );
};

export default React.memo(ControlBlocksShineriumTable);
