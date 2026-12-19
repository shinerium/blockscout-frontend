// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import type { ShineriumControlBlockDetailed } from 'src/features/chain-variants/shinerium/types/api';

import RawDataSnippet from 'src/shared/data/RawDataSnippet';

interface Props {
  readonly data: ShineriumControlBlockDetailed['raw'];
  readonly isLoading: boolean;
}

const ControlBlockShineriumJson = ({ data, isLoading }: Props) => {
  if (!isLoading && !data) {
    return <Box>The explorer&apos;s node gives no JSON of this control block now.</Box>;
  }

  return (
    <RawDataSnippet
      data={ JSON.stringify(data, undefined, 4) }
      isLoading={ isLoading }
      textareaMaxHeight={{ base: '400px', lg: '600px' }}
    />
  );
};

export default React.memo(ControlBlockShineriumJson);
