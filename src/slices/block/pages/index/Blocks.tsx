// SPDX-License-Identifier: LicenseRef-Blockscout

import { upperFirst } from 'es-toolkit';
import { useRouter } from 'next/router';
import React from 'react';

import type { TabItemRegular } from 'src/toolkit/components/AdaptiveTabs/types';

import PageTitle from 'src/shell/page/title/PageTitle';

import BlocksContent from 'src/slices/block/pages/index/BlocksContent';
import BlocksTabSlot from 'src/slices/block/pages/index/BlocksTabSlot';
import { BLOCK_ITEM } from 'src/slices/block/stubs/list';

import ControlBlocksShinerium from 'src/features/chain-variants/shinerium/pages/control-block-index/ControlBlocksShinerium';
import useControlBlocksShineriumQuery from 'src/features/chain-variants/shinerium/pages/control-block-index/useControlBlocksShineriumQuery';
import Flashblocks from 'src/features/flashblocks/pages/index/Flashblocks';

import config from 'src/config';
import useIsMobile from 'src/shared/hooks/useIsMobile';
import useApiPaginatedQuery from 'src/shared/pagination/useApiPaginatedQuery';
import { generateListStub } from 'src/shared/pagination/utils';
import getQueryParamString from 'src/shared/router/get-query-param-string';

import RoutedTabs from 'src/toolkit/components/RoutedTabs/RoutedTabs';

const flashblocksFeature = config.features.flashblocks;
const hasForks = !config.features.shinerium.isEnabled;

const TAB_LIST_PROPS = {
  marginBottom: 0,
  pt: 6,
  pb: 6,
  marginTop: -5,
};

const BlocksPageContent = () => {
  const router = useRouter();
  const isMobile = useIsMobile();
  const tab = getQueryParamString(router.query.tab);

  const blocksQuery = useApiPaginatedQuery({
    resourceName: 'core:blocks',
    queryParams: { type: 'block' },
    options: {
      enabled: tab === 'blocks' || !tab,
      placeholderData: generateListStub<'core:blocks'>(BLOCK_ITEM, 50, { next_page_params: {
        block_number: 8988686,
        items_count: 50,
      } }),
    },
  });
  const reorgsQuery = useApiPaginatedQuery({
    resourceName: 'core:blocks',
    queryParams: { type: 'reorg' },
    options: {
      enabled: hasForks && tab === 'reorgs',
      placeholderData: generateListStub<'core:blocks'>(BLOCK_ITEM, 50, { next_page_params: {
        block_number: 8988686,
        items_count: 50,
      } }),
    },
  });
  const unclesQuery = useApiPaginatedQuery({
    resourceName: 'core:blocks',
    queryParams: { type: 'uncle' },
    options: {
      enabled: hasForks && tab === 'uncles',
      placeholderData: generateListStub<'core:blocks'>(BLOCK_ITEM, 50, { next_page_params: {
        block_number: 8988686,
        items_count: 50,
      } }),
    },
  });

  const controlBlocksQuery = useControlBlocksShineriumQuery(tab === 'control_blocks');

  const isFlashblocksTab = flashblocksFeature.isEnabled && flashblocksFeature.tabIds.some((id) => id === tab);

  const pagination = (() => {
    if (tab === 'reorgs') {
      return reorgsQuery.pagination;
    }
    if (tab === 'uncles') {
      return unclesQuery.pagination;
    }
    if (tab === 'control_blocks') {
      return controlBlocksQuery.pagination;
    }
    if (isFlashblocksTab) {
      return null;
    }
    return blocksQuery.pagination;
  })();

  const tabs: Array<TabItemRegular> = [
    { id: 'blocks', title: hasForks ? 'All' : 'All blocks', component: <BlocksContent type="block" query={ blocksQuery }/> },
    flashblocksFeature.isEnabled && { id: flashblocksFeature.tabIds, title: upperFirst(flashblocksFeature.name) + 's', component: <Flashblocks/> },
    config.features.shinerium.isEnabled && { id: 'control_blocks', title: 'Control blocks', component: <ControlBlocksShinerium query={ controlBlocksQuery }/> },
    hasForks && { id: 'reorgs', title: 'Forked', component: <BlocksContent type="reorg" query={ reorgsQuery }/> },
    hasForks && { id: 'uncles', title: 'Uncles', component: <BlocksContent type="uncle" query={ unclesQuery }/> },
  ].filter(Boolean);

  return (
    <>
      <PageTitle title="Blocks" withTextAd/>
      <RoutedTabs
        tabs={ tabs }
        listProps={ isMobile ? undefined : TAB_LIST_PROPS }
        rightSlot={ <BlocksTabSlot pagination={ pagination }/> }
        stickyEnabled={ !isMobile && !isFlashblocksTab }
      />
    </>
  );
};

export default BlocksPageContent;
