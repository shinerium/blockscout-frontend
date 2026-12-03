// SPDX-License-Identifier: LicenseRef-Blockscout

import { Box } from '@chakra-ui/react';
import React from 'react';

import type { ShineriumWalletRelease } from 'src/features/chain-variants/shinerium/types/config';

import ShineriumReleaseKeys from 'src/features/chain-variants/shinerium/components/ShineriumReleaseKeys';

import Time from 'src/shared/date-and-time/Time';
import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Heading } from 'src/toolkit/chakra/heading';
import { Truncate } from 'src/toolkit/components/truncation/Truncate';

interface Props {
  readonly release: ShineriumWalletRelease | null;
}

const WalletShineriumRelease = ({ release }: Props) => {
  return (
    <>
      <Heading level="3" mt={ 4 }>Release verification facts</Heading>
      <Box color="text.secondary">
        Written here apart from the wallet&apos;s host, so that a changed wallet cannot change them too.
      </Box>
      { release ? (
        <DetailedInfo.Container templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(min-content, 200px) minmax(0, 1fr)' }}>
          <DetailedInfo.ItemLabel hint="The release that the wallet's address should serve">
            Version
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            { release.version }
          </DetailedInfo.ItemValue>

          <DetailedInfo.ItemLabel hint="When this release came into force">
            Release date
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <Time timestamp={ release.date } format="ll"/>
          </DetailedInfo.ItemValue>

          <DetailedInfo.ItemLabel hint="The SHA-256 of the release's SHA256SUMS, as an independent rebuild gives it">
            SHA256SUMS hash
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue flexWrap="nowrap">
            <Box overflow="hidden">
              <Truncate value={ release.sha256sums_hash }/>
            </Box>
            <CopyToClipboard text={ release.sha256sums_hash }/>
          </DetailedInfo.ItemValue>

          <DetailedInfo.ItemLabel hint="A release signed by either key is valid">
            Release keys
          </DetailedInfo.ItemLabel>
          <DetailedInfo.ItemValue>
            <ShineriumReleaseKeys keys={ release.keys }/>
          </DetailedInfo.ItemValue>
        </DetailedInfo.Container>
      ) : (
        <Box>
          ShineKey&apos;s first public release is not out yet. From then on this page shows the release in force and its date,
          the SHA-256 of its SHA256SUMS and the release keys&apos; fingerprints.
        </Box>
      ) }
    </>
  );
};

export default React.memo(WalletShineriumRelease);
