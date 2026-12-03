// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Code, Flex, VStack } from '@chakra-ui/react';
import React from 'react';

import PageTitle from 'src/shell/page/title/PageTitle';

import config from 'src/config';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { Button } from 'src/toolkit/chakra/button';
import { Heading } from 'src/toolkit/chakra/heading';

import WalletShineriumRelease from './WalletShineriumRelease';

const feature = config.features.shinerium;

const WalletShinerium = () => {
  if (!feature.isEnabled || !feature.walletUrl) {
    return null;
  }

  return (
    <>
      <PageTitle title="ShineKey Wallet"/>
      <VStack alignItems="stretch" gap={ 4 } maxW="900px">
        <Box>
          ShineKey is the web wallet of { config.chain.name }. Your keys are made, kept encrypted and used in your own browser:
          the wallet&apos;s server only delivers its files. Beside its ECDSA key, an account can turn on post-quantum protection
          with an FN-DSA (Falcon) key, and keeps its address and its funds.
        </Box>
        <Flex flexDirection={{ base: 'column', lg: 'row' }} alignItems={{ base: 'flex-start', lg: 'center' }} gap={ 3 }>
          <Button asChild size="lg">
            <a href={ feature.walletUrl } target="_blank" rel="noopener noreferrer">
              Open ShineKey Wallet
              <SpriteIcon name="link_external" boxSize={ 4 }/>
            </a>
          </Button>
          <Code bgColor="transparent" p={ 0 } textStyle="md" wordBreak="break-all">{ feature.walletUrl }</Code>
        </Flex>
        <Box color="text.secondary">
          Before you unlock the wallet, check that your browser&apos;s address bar shows this address.
        </Box>

        <Heading level="3" mt={ 4 }>Good to know</Heading>
        { config.chain.isTestnet && (
          <Box>Test SHN come from the test network&apos;s faucet, through the wallet.</Box>
        ) }
        <Box>
          MetaMask and other wallets sign for an account without post-quantum protection. Once an account requires its
          post-quantum key, only a wallet that adds that key&apos;s signature, such as ShineKey, can send from it.
        </Box>
        <Box>
          The explorer shows on a transaction&apos;s page whether it was signed classically or hybrid, and on an account&apos;s
          page its post-quantum key.
        </Box>

        <WalletShineriumRelease release={ feature.walletRelease }/>
      </VStack>
    </>
  );
};

export default WalletShinerium;
