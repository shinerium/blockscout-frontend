// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import ActionBar from 'src/shell/page/action-bar/ActionBar';

import useIsMobile from 'src/shared/hooks/useIsMobile';
import DataList from 'src/shared/lists/DataList';
import Pagination from 'src/shared/pagination/Pagination';

import { TableContainerScrollable } from 'src/toolkit/chakra/table';

import ControlBlocksShineriumTable from './ControlBlocksShineriumTable';
import type { ControlBlocksShineriumQuery } from './useControlBlocksShineriumQuery';

const TABS_HEIGHT = 88;

interface Props {
  readonly query: ControlBlocksShineriumQuery;
}

const ControlBlocksShinerium = ({ query }: Props) => {
  const isMobile = useIsMobile();

  const content = query.data?.items ? (
    <TableContainerScrollable>
      <ControlBlocksShineriumTable
        data={ query.data.items }
        isLoading={ query.isInitialLoading }
        top={ query.pagination.isVisible ? TABS_HEIGHT : 0 }
        resetKey={ query.queryHash }
      />
    </TableContainerScrollable>
  ) : null;

  const actionBar = isMobile && query.pagination.isVisible ? (
    <ActionBar mt={ -6 }>
      <Pagination ml="auto" { ...query.pagination }/>
    </ActionBar>
  ) : null;

  return (
    <DataList
      isError={ query.isError }
      itemsNum={ query.data?.items.length }
      emptyText="There are no control blocks."
      emptyStateProps={{ term: 'control block' }}
      actionBar={ actionBar }
      isTransitioning={ query.isTransitioning }
    >
      { content }
    </DataList>
  );
};

export default React.memo(ControlBlocksShinerium);
