// SPDX-License-Identifier: LicenseRef-Blockscout

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React from 'react';

import type { Props } from 'src/server/getServerSideProps/handlers';
import PageNextJs from 'src/server/PageNextJs';

const ControlBlockShinerium = dynamic(
  () => import('src/features/chain-variants/shinerium/pages/control-block-details/ControlBlockShinerium'),
  { ssr: false },
);

const Page: NextPage<Props> = (props: Props) => {
  return (
    <PageNextJs pathname="/control-block/[number]" query={ props.query }>
      <ControlBlockShinerium/>
    </PageNextJs>
  );
};

export default Page;

export { shineriumControlBlock as getServerSideProps } from 'src/server/getServerSideProps/main';
