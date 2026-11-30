// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import SpriteIcon from 'src/sprite/SpriteIcon';

import { Button } from 'src/toolkit/chakra/button';
import { useClipboard } from 'src/toolkit/hooks/useClipboard';

interface Props {
  readonly text: string;
  readonly label: string;
  readonly isLoading: boolean;
}

const NodeSyncShineriumCopyButton = ({ text, label, isLoading }: Props) => {
  const { hasCopied, copy } = useClipboard(text);

  return (
    <Button variant="outline" size="sm" onClick={ copy } loadingSkeleton={ isLoading }>
      <SpriteIcon name={ hasCopied ? 'copy_check' : 'copy' } boxSize={ 5 }/>
      { hasCopied ? 'Copied' : label }
    </Button>
  );
};

export default React.memo(NodeSyncShineriumCopyButton);
