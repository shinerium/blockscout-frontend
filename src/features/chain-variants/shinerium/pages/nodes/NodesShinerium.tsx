// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Code, VStack } from '@chakra-ui/react';
import { route } from 'nextjs-routes';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';


import config from 'src/config';

import { Heading } from 'src/toolkit/chakra/heading';
import { Link } from 'src/toolkit/chakra/link';

import NodesShineriumRelease from './NodesShineriumRelease';

const feature = config.features.shinerium;

const NodesShinerium = () => {
  if (!feature.isEnabled) {
    return null;
  }

  const release = feature.nodeRelease;

  return (
    <>
      <PageTitle title="Shine releases"/>
      <VStack alignItems="stretch" gap={ 3 } maxW="1000px">
        <Box maxW="900px">
          Shine is the node software of Shinerium. One release runs every kind of node: the profile in{ ' ' }
          <Code>shinenode.env</Code> (<Code>NODE_ROLE</Code>: validator, rpc, support or custom) decides which, and{ ' ' }
          <Code>--archive</Code> in <Code>NODE_ARGS</Code> keeps every state.
        </Box>

        <Heading level="2" mt={ 4 }>Latest release</Heading>
        { release ? (
          <>
            <NodesShineriumRelease release={ release }/>

            <Heading level="3" mt={ 6 }>Update a node</Heading>
            <Box>
              In the node&apos;s folder, <Code>./checkShine.sh</Code> fetches a new release and checks its signature itself.
              Then restart the node: <Code>sudo systemctl restart shinerium</Code> for the service.
            </Box>
          </>
        ) : (
          <Box>The latest release is not set for this explorer.</Box>
        ) }

        <Heading level="3" mt={ 6 }>Joining the network</Heading>
        <Box>
          A node that joins a running network, or comes back after more than 7 days, needs a recent checkpoint:{ ' ' }
          <Link href={ route({ pathname: '/node-sync' }) }>Sync checkpoint</Link>. The public RPC and the bootnodes:{ ' ' }
          <Link href={ route({ pathname: '/rpc' }) }>RPC and bootnodes</Link>.
        </Box>
      </VStack>
    </>
  );
};

export default NodesShinerium;
