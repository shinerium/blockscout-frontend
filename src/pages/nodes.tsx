// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const NodesShinerium = dynamic(
  () => import('src/features/chain-variants/shinerium/pages/nodes/NodesShinerium'),
  { ssr: false },
);

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/nodes">
      <NodesShinerium/>
    </PageNextJs>
  );
};

export default Page;

export { shineriumNodes as getServerSideProps } from 'src/server/getServerSideProps/main';
