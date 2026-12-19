// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, HStack } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import React from 'react';

import type { TabItemRegular } from 'src/toolkit/components/AdaptiveTabs/types';

import useApiQuery from 'src/api/hooks/useApiQuery';

import PageTitle from 'src/shell/page/title/PageTitle';

import TextAd from 'src/features/ads/text/components/TextAd';
import ShineriumEpochEntity from 'src/features/chain-variants/shinerium/components/ShineriumEpochEntity';
import { SHINERIUM_CONTROL_BLOCK_DETAILED } from 'src/features/chain-variants/shinerium/stubs';

import throwOnResourceLoadError from 'src/shared/errors/throw-on-resource-load-error';
import getQueryParamString from 'src/shared/router/get-query-param-string';

import RoutedTabs from 'src/toolkit/components/RoutedTabs/RoutedTabs';

import ControlBlockShineriumDetails from './info/ControlBlockShineriumDetails';
import ControlBlockShineriumJson from './json/ControlBlockShineriumJson';

const NO_TABS: Array<TabItemRegular> = [];

const ControlBlockShinerium = () => {
  const router = useRouter();
  const number = getQueryParamString(router.query.number);

  const query = useApiQuery('core:shinerium_control_block', {
    pathParams: { number },
    queryOptions: { enabled: Boolean(number), placeholderData: SHINERIUM_CONTROL_BLOCK_DETAILED },
  });

  throwOnResourceLoadError(query);

  const isLoading = query.isPlaceholderData;
  const data = query.data;

  const tabs: Array<TabItemRegular> = React.useMemo(() => data ? [
    { id: 'index', title: 'Details', component: <ControlBlockShineriumDetails data={ data } isLoading={ isLoading }/> },
    { id: 'json', title: 'JSON', component: <ControlBlockShineriumJson data={ data.raw } isLoading={ isLoading }/> },
  ] : NO_TABS, [ data, isLoading ]);

  const titleSecondRow = data ? (
    <HStack textStyle={{ base: 'heading.sm', lg: 'heading.md' }} flexWrap="wrap">
      <Box color="text.secondary">Starts epoch</Box>
      <ShineriumEpochEntity number={ data.number } variant="subheading" noIcon isLoading={ isLoading }/>
      { data.ended_epoch && (
        <>
          <Box color="text.secondary">and ends</Box>
          <ShineriumEpochEntity number={ data.ended_epoch.number } variant="subheading" noIcon isLoading={ isLoading }/>
        </>
      ) }
    </HStack>
  ) : null;

  return (
    <>
      <TextAd mb={ 6 }/>
      <PageTitle title={ `Control block #${ number }` } secondRow={ titleSecondRow } isLoading={ isLoading }/>
      { data && <RoutedTabs tabs={ tabs } isLoading={ isLoading }/> }
    </>
  );
};

export default ControlBlockShinerium;
