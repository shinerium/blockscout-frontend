// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Flex, chakra } from '@chakra-ui/react';
import React from 'react';

import useApiQuery from 'src/api/hooks/useApiQuery';

import { SHINERIUM_THROUGHPUT } from 'src/features/chain-variants/shinerium/stubs';
import { getThroughputFigure } from 'src/features/chain-variants/shinerium/utils/throughput';

import SpriteIcon from 'src/sprite/SpriteIcon';

import { Skeleton } from 'src/toolkit/chakra/skeleton';
import { Tooltip } from 'src/toolkit/chakra/tooltip';
import { SECOND } from 'src/toolkit/utils/consts';
import { mdash } from 'src/toolkit/utils/htmlEntities';

import useStatsHome from '../useStatsHome';
import { getStatsHomeDataItem } from '../utils';

const THROUGHPUT_REFETCH_INTERVAL = 5 * SECOND;
const THROUGHPUT_RETRY_INTERVAL = 30 * SECOND;

const HomeStatsShineriumBlockTime = () => {
  const { coreApiQuery, statsApiQuery } = useStatsHome();
  const blockTimeItem = getStatsHomeDataItem('average_block_time', coreApiQuery, statsApiQuery);

  const throughputQuery = useApiQuery('core:shinerium_throughput', {
    queryOptions: {
      placeholderData: SHINERIUM_THROUGHPUT,
      refetchInterval: (query) => query.state.status === 'error' ? THROUGHPUT_RETRY_INTERVAL : THROUGHPUT_REFETCH_INTERVAL,
    },
  });

  const throughput = React.useMemo(() => {
    return getThroughputFigure(throughputQuery.isError ? undefined : throughputQuery.data, undefined);
  }, [ throughputQuery.isError, throughputQuery.data ]);

  const hint = React.useMemo(() => throughput.hint.map((line) => <Box key={ line }>{ line }</Box>), [ throughput.hint ]);

  if (!blockTimeItem || blockTimeItem.id !== 'average_block_time') {
    return null;
  }

  const isBlockTimeLoading = blockTimeItem.isLoading;
  const isThroughputLoading = throughputQuery.isPlaceholderData;
  const blockTime = !blockTimeItem.isError && blockTimeItem.data ? `${ Number(blockTimeItem.data).toFixed(1) }s` : mdash;

  return (
    <Flex
      alignItems="center"
      bgColor={ isBlockTimeLoading ? { _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' } : { _light: 'theme.stats.bg._light', _dark: 'theme.stats.bg._dark' } }
      p={ 3 }
      borderRadius="base"
      columnGap={ 2 }
      w="100%"
      h="100%"
      _odd={{ _last: { gridColumn: 'span 2' } }}
    >
      <SpriteIcon
        name="clock-light"
        p={ 2 }
        boxSize="40px"
        isLoading={ isBlockTimeLoading }
        borderRadius="base"
        display={{ base: 'none', lg: 'block' }}
        flexShrink={ 0 }
      />
      <Flex columnGap={ 3 } minW={ 0 } flexGrow={ 1 }>
        <Box minW={ 0 }>
          <Skeleton loading={ isBlockTimeLoading } color="text.secondary" textStyle="xs" w="fit-content" whiteSpace="nowrap">
            <h2>
              <chakra.span hideFrom="xl">Avg block time</chakra.span>
              <chakra.span hideBelow="xl">{ blockTimeItem.title || 'Average block time' }</chakra.span>
            </h2>
          </Skeleton>
          <Skeleton loading={ isBlockTimeLoading } fontWeight="medium" textStyle="heading.md" w="fit-content">
            { blockTime }
          </Skeleton>
        </Box>
        <Tooltip content={ hint } disabled={ isThroughputLoading }>
          <Box borderLeftWidth="1px" borderColor="border.divider" pl={ 3 } flexShrink={ 0 }>
            <Skeleton loading={ isThroughputLoading } color="text.secondary" textStyle="xs" w="fit-content" whiteSpace="nowrap">
              <h2>TPS (1m)</h2>
            </Skeleton>
            <Skeleton loading={ isThroughputLoading } fontWeight="medium" textStyle="heading.md" fontVariantNumeric="tabular-nums" w="fit-content">
              { throughput.value }
            </Skeleton>
          </Box>
        </Tooltip>
      </Flex>
    </Flex>
  );
};

export default React.memo(HomeStatsShineriumBlockTime);
