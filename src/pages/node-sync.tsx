// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const NodeSyncShinerium = dynamic(
  () => import('src/features/chain-variants/shinerium/pages/node-sync/NodeSyncShinerium'),
  { ssr: false },
);

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/node-sync">
      <NodeSyncShinerium/>
    </PageNextJs>
  );
};

export default Page;

export { shineriumNodeSync as getServerSideProps } from 'src/server/getServerSideProps/main';
