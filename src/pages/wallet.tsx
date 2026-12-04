// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import PageNextJs from 'src/server/PageNextJs';

const WalletShinerium = dynamic(
  () => import('src/features/chain-variants/shinerium/pages/wallet/WalletShinerium'),
  { ssr: false },
);

const Page: NextPage = () => {
  return (
    <PageNextJs pathname="/wallet">
      <WalletShinerium/>
    </PageNextJs>
  );
};

export default Page;

export { shineriumWallet as getServerSideProps } from 'src/server/getServerSideProps/main';
