// SPDX-License-Identifier: LicenseRef-Blockscout

import { Code, Flex } from '@chakra-ui/react';
import React from 'react';

import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Skeleton } from 'src/toolkit/chakra/skeleton';

interface Props {
  readonly code: string;
  readonly isLoading: boolean;
}

const NodeSyncShineriumSnippet = ({ code, isLoading }: Props) => {
  return (
    <Skeleton loading={ isLoading } w="100%">
      <Flex
        alignItems="flex-start"
        columnGap={ 2 }
        bgColor={{ _light: 'blackAlpha.50', _dark: 'whiteAlpha.50' }}
        borderRadius="base"
        p={{ base: 2, lg: 3 }}
      >
        <Code flexGrow={ 1 } minW={ 0 } display="block" bgColor="transparent" whiteSpace="pre-wrap" wordBreak="break-all" textStyle="sm">
          { code }
        </Code>
        <CopyToClipboard text={ code } ml={ 0 } flexShrink={ 0 }/>
      </Flex>
    </Skeleton>
  );
};

export default React.memo(NodeSyncShineriumSnippet);
