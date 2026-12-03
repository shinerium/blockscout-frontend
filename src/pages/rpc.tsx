// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const RpcShinerium = dynamic(
  () => import('src/features/chain-variants/shinerium/pages/rpc/RpcShinerium'),
  { ssr: false },
);

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/rpc">
      <RpcShinerium/>
    </PageNextJs>
  );
};

export default Page;

export { shineriumNodes as getServerSideProps } from 'src/server/getServerSideProps/main';
