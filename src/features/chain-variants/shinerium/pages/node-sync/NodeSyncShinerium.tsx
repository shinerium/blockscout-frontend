// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import useApiQuery from 'src/api/hooks/useApiQuery';

import PageTitle from 'src/shell/page/title/PageTitle';

import { SHINERIUM_CHECKPOINT } from 'src/features/chain-variants/shinerium/stubs';

import { Alert } from 'src/toolkit/chakra/alert';
import { Heading } from 'src/toolkit/chakra/heading';
import { SECOND } from 'src/toolkit/utils/consts';

import NodeSyncShineriumCheckpoint from './NodeSyncShineriumCheckpoint';
import NodeSyncShineriumGuide from './NodeSyncShineriumGuide';

const CHECKPOINT_REFETCH_INTERVAL = 30 * SECOND;

const NodeSyncShinerium = () => {
  const query = useApiQuery('core:shinerium_checkpoint', {
    queryOptions: {
      placeholderData: SHINERIUM_CHECKPOINT,
      refetchInterval: (query) => query.state.status === 'error' ? false : CHECKPOINT_REFETCH_INTERVAL,
    },
  });

  const isLoading = query.isPlaceholderData;

  return (
    <>
      <PageTitle title="Sync checkpoint"/>
      <Box mb={ 6 } maxW="900px">
        A node starts from its own last final block. One that joins the network, or comes back after more than 7 days,
        needs a recent one instead: a checkpoint, which it takes on trust and then checks every block against.
      </Box>
      <Heading level="2" mb={ 4 }>Latest sync checkpoint</Heading>
      { query.isError || !query.data ? (
        <Alert status="warning" w="fit-content">
          The explorer&apos;s node gives no checkpoint at the moment. Take one from a node you run: smartfhs.checkpoint() in ./attach.sh.
        </Alert>
      ) : (
        <>
          <NodeSyncShineriumCheckpoint data={ query.data } isLoading={ isLoading }/>
          <NodeSyncShineriumGuide data={ query.data } isLoading={ isLoading }/>
        </>
      ) }
    </>
  );
};

export default NodeSyncShinerium;
