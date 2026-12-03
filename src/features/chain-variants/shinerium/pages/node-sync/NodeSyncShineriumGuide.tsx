// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Code, VStack } from '@chakra-ui/react';
import React from 'react';

import type { ShineriumCheckpoint } from 'src/features/chain-variants/shinerium/types/api';

import buildUrl from 'src/api/utils/build-url';

import ShineriumCodeSnippet from 'src/features/chain-variants/shinerium/components/ShineriumCodeSnippet';
import {
  getCheckpointJsonCommand,
  getCheckpointNodeArgs,
  getCheckpointRpcCommand,
  toQuantity,
} from 'src/features/chain-variants/shinerium/utils/checkpoint';

import config from 'src/config';

import { Heading } from 'src/toolkit/chakra/heading';
import { Link } from 'src/toolkit/chakra/link';

interface Props {
  readonly data: ShineriumCheckpoint;
  readonly isLoading: boolean;
}

const NodeSyncShineriumGuide = ({ data, isLoading }: Props) => {
  const rpcUrl = config.chain.rpcUrls[0];
  const jsonUrl = buildUrl('core:shinerium_checkpoint', undefined, undefined, true);

  return (
    <VStack alignItems="stretch" gap={ 3 } maxW="1000px">
      <Heading level="3" mt={ 8 }>Use it</Heading>
      <Box>
        On the node, put the flag in <Code>NODE_ARGS</Code> of <Code>shinenode.env</Code> before <Code>./initShine.sh</Code>:
      </Box>
      <ShineriumCodeSnippet code={ getCheckpointNodeArgs(data.checkpoint) } isLoading={ isLoading }/>
      <Box color="text.secondary">
        The node still fetches and checks every block, and stops if the chain does not lead to the checkpoint.
        It takes a checkpoint up to 7 days old, or 14 days at most with <Code>--checkpoint.maxage 336h</Code>:
        a node away for longer needs a new one. At a network reset take the flag out, since <Code>run.sh</Code> refuses
        a checkpoint from before the genesis.
      </Box>

      <Heading level="3" mt={ 8 }>Check it with a second source</Heading>
      <Box>
        A checkpoint is worth what its source is: whoever controls a page like this one could show a block of another chain.
        Before a node starts from it, compare it with a source you trust.
      </Box>
      <Box>On a node you run, in <Code>./attach.sh</Code>, the same block must have the same hash:</Box>
      <ShineriumCodeSnippet code={ `eth.getBlock(${ data.number }).hash` } isLoading={ isLoading }/>
      <Box color="text.secondary">
        A node that is in step gives the same checkpoint with <Code>smartfhs.checkpoint()</Code>.
      </Box>
      { rpcUrl && (
        <>
          <Box>On the public RPC node, which runs apart from the explorer:</Box>
          <ShineriumCodeSnippet code={ getCheckpointRpcCommand(rpcUrl, data.number) } isLoading={ isLoading }/>
          <Box color="text.secondary" wordBreak="break-all">
            Its hash must be { data.hash }, and its timestamp { toQuantity(data.time) }.
          </Box>
        </>
      ) }

      <Heading level="3" mt={ 8 }>For scripts</Heading>
      <Box>
        The same checkpoint as JSON: <Link href={ jsonUrl } external wordBreak="break-all">{ jsonUrl }</Link>
      </Box>
      <ShineriumCodeSnippet code={ getCheckpointJsonCommand(jsonUrl) } isLoading={ isLoading }/>
    </VStack>
  );
};

export default React.memo(NodeSyncShineriumGuide);
