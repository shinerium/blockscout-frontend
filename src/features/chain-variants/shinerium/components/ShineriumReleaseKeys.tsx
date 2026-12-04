// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box, Code, Flex, VStack } from '@chakra-ui/react';
import React from 'react';

import type { ShineriumReleaseKey } from 'src/features/chain-variants/shinerium/types/config';

import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

interface Props {
  readonly keys: Array<ShineriumReleaseKey>;
}

const ShineriumReleaseKeys = ({ keys }: Props) => {
  return (
    <VStack alignItems="stretch" gap={ 1 } minW={ 0 }>
      { keys.map((key) => (
        <Flex key={ key.fingerprint } columnGap={ 2 } alignItems="center" minW={ 0 }>
          <Box flexShrink={ 0 } color="text.secondary">Key { key.name }</Box>
          <Code bgColor="transparent" p={ 0 } wordBreak="break-all" whiteSpace="normal" textStyle="sm">{ key.fingerprint }</Code>
          <CopyToClipboard text={ key.fingerprint } ml={ 0 }/>
        </Flex>
      )) }
    </VStack>
  );
};

export default React.memo(ShineriumReleaseKeys);
