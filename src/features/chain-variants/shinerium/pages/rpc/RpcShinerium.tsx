// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Code, Flex, VStack } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import ShineriumCodeSnippet from 'src/features/chain-variants/shinerium/components/ShineriumCodeSnippet';
import { toQuantity } from 'src/features/chain-variants/shinerium/utils/checkpoint';
import { getBootnodesToml, getEnodeHost } from 'src/features/chain-variants/shinerium/utils/node-setup';

import config from 'src/config';
import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Heading } from 'src/toolkit/chakra/heading';

const feature = config.features.shinerium;

const RpcShinerium = () => {
  if (!feature.isEnabled) {
    return null;
  }

  const rpcUrl = config.chain.rpcUrls[0];
  const chainIdHex = toQuantity(Number(config.chain.id));

  return (
    <>
      <PageTitle title="RPC and bootnodes"/>
      <VStack alignItems="stretch" gap={ 3 } maxW="1000px">
        <Heading level="2">Public RPC</Heading>
        <DetailedInfo.Container templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(min-content, 200px) minmax(0, 1fr)' }}>
          { rpcUrl && (
            <>
              <DetailedInfo.ItemLabel hint="JSON-RPC over HTTPS, for wallets and apps">
                HTTPS
              </DetailedInfo.ItemLabel>
              <DetailedInfo.ItemValue>
                <Code bgColor="transparent" p={ 0 } textStyle="md" wordBreak="break-all">{ rpcUrl }</Code>
                <CopyToClipboard text={ rpcUrl }/>
              </DetailedInfo.ItemValue>
            </>
          ) }
          { feature.rpcWsUrl && (
            <>
              <DetailedInfo.ItemLabel hint="JSON-RPC over WebSocket, for subscriptions">
                WebSocket
              </DetailedInfo.ItemLabel>
              <DetailedInfo.ItemValue>
                <Code bgColor="transparent" p={ 0 } textStyle="md" wordBreak="break-all">{ feature.rpcWsUrl }</Code>
                <CopyToClipboard text={ feature.rpcWsUrl }/>
              </DetailedInfo.ItemValue>
            </>
          ) }
          <DetailedInfo.ItemLabel hint="The chain ID that a wallet and every signed transaction name">
            Chain ID
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            { config.chain.id } ({ chainIdHex })
            <CopyToClipboard text={ config.chain.id ?? '' }/>
          </DetailedInfo.ItemValue>
          <DetailedInfo.ItemLabel hint="The network's coin">
            Currency
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            { config.chain.currency.name } ({ config.chain.currency.symbol }), { config.chain.currency.decimals } decimals
          </DetailedInfo.ItemValue>
          <DetailedInfo.ItemLabel hint="The JSON-RPC namespaces the public node serves">
            Namespaces
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <Code bgColor="transparent" p={ 0 } textStyle="md">eth, net, web3, shn</Code>
          </DetailedInfo.ItemValue>
        </DetailedInfo.Container>

        <Heading level="2" mt={ 8 }>Bootnodes</Heading>
        <Box maxW="900px">
          A new node finds its first peers through these. The release&apos;s <Code>shine.toml</Code> lists them already,
          so a node needs them only when its own list is gone or out of date.
        </Box>
        { feature.bootnodes.length > 0 ? (
          <>
            <VStack alignItems="stretch" gap={ 2 }>
              { feature.bootnodes.map((enode) => (
                <Flex
                  key={ enode }
                  flexDir={{ base: 'column', lg: 'row' }}
                  columnGap={ 2 }
                  rowGap={ 1 }
                  alignItems={{ base: 'stretch', lg: 'flex-start' }}
                  minW={ 0 }
                >
                  <Box flexShrink={ 0 } minW={{ lg: '180px' }} color="text.secondary">{ getEnodeHost(enode) }</Box>
                  <Flex columnGap={ 2 } alignItems="flex-start" minW={ 0 }>
                    <Code bgColor="transparent" p={ 0 } textStyle="sm" wordBreak="break-all" minW={ 0 }>{ enode }</Code>
                    <CopyToClipboard text={ enode } ml={ 0 }/>
                  </Flex>
                </Flex>
              )) }
            </VStack>
            <Box mt={ 2 }>In <Code>shine.toml</Code>:</Box>
            <ShineriumCodeSnippet code={ getBootnodesToml(feature.bootnodes) } isLoading={ false }/>
          </>
        ) : (
          <Box>The bootnodes are not set for this explorer.</Box>
        ) }
      </VStack>
    </>
  );
};

export default RpcShinerium;
