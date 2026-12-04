// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { ShineriumNodeRelease } from 'src/features/chain-variants/shinerium/types/config';

import ShineriumReleaseKeys from 'src/features/chain-variants/shinerium/components/ShineriumReleaseKeys';

import Time from 'src/shared/date-and-time/Time';
import * as DetailedInfo from 'src/shared/detailed-info/DetailedInfo';
import CopyToClipboard from 'src/shared/texts/CopyToClipboard';

import { Link } from 'src/toolkit/chakra/link';

interface Props {
  readonly release: ShineriumNodeRelease;
}

const NodesShineriumRelease = ({ release }: Props) => {
  return (
    <DetailedInfo.Container templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(min-content, 200px) minmax(0, 1fr)' }}>
      <DetailedInfo.ItemLabel hint="The release that every node of the network should run">
        Version
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue>
        { release.version }
        <CopyToClipboard text={ release.version }/>
      </DetailedInfo.ItemValue>

      <DetailedInfo.ItemLabel hint="The release's number in the update channel: an updater takes no release older than the one it has">
        Sequence
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue>
        { release.sequence }
      </DetailedInfo.ItemValue>

      <DetailedInfo.ItemLabel hint="When the release was signed and published">
        Released
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue>
        <Time timestamp={ release.released }/>
      </DetailedInfo.ItemValue>

      <DetailedInfo.ItemLabel hint="Where installShine.sh and checkShine.sh fetch the release">
        Update server
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue>
        <Link href={ release.update_url } external wordBreak="break-all">{ release.update_url }</Link>
      </DetailedInfo.ItemValue>

      <DetailedInfo.ItemLabel hint="A release is genuine when either key signed its SHA256SUMS">
        Release keys
      </DetailedInfo.ItemLabel>
      <DetailedInfo.ItemValue>
        <ShineriumReleaseKeys keys={ release.keys }/>
      </DetailedInfo.ItemValue>
    </DetailedInfo.Container>
  );
};

export default React.memo(NodesShineriumRelease);
