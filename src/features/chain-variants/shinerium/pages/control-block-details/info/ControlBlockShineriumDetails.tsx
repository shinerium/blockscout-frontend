// SPDX-License-Identifier: LicenseRef-Blockscout

import React from 'react';

import type { ShineriumControlBlockDetailed } from 'src/features/chain-variants/shinerium/types/api';

import { Heading } from 'src/toolkit/chakra/heading';

import ControlBlockShineriumEndingCommittee from './ControlBlockShineriumEndingCommittee';
import ControlBlockShineriumFields from './ControlBlockShineriumFields';
import ControlBlockShineriumSeatedCommittee from './ControlBlockShineriumSeatedCommittee';

interface Props {
  readonly data: ShineriumControlBlockDetailed;
  readonly isLoading: boolean;
}

const ControlBlockShineriumDetails = ({ data, isLoading }: Props) => {
  return (
    <>
      <ControlBlockShineriumFields data={ data } isLoading={ isLoading }/>
      { data.ended_epoch && data.ending_committee.length > 0 && (
        <>
          <Heading level="3" mt={ 8 } mb={ 4 }>{ `The committee that ended (epoch ${ data.ended_epoch.number })` }</Heading>
          <ControlBlockShineriumEndingCommittee
            members={ data.ending_committee }
            qcs={ data.ended_epoch.qcs }
            isLoading={ isLoading }
          />
        </>
      ) }
      <Heading level="3" mt={ 8 } mb={ 4 }>{ `The committee it seats (epoch ${ data.number })` }</Heading>
      <ControlBlockShineriumSeatedCommittee members={ data.seated_committee } isLoading={ isLoading }/>
    </>
  );
};

export default React.memo(ControlBlockShineriumDetails);
